# 提示词记录 · wangweimin_prompt.md

> 每次向 AI 发出开发指令后追加记录：时间 | 提示词全文 | 大模型名称。禁止覆盖。

---

## 2026-11-19 19:40 | DeepSeek-V4.1-Flash

```
在当前项目根目录创建 AGENTS.md，写入以下规则。

## 项目结构与技术栈
- 前端：frontend/ 目录
  - 原生 HTML、CSS、JavaScript，禁止使用任何第三方库、框架、CDN 链接
  - 目录结构：frontend/ 下建 css/、js/、fonts/、images/ 子目录；fonts/ 存放 iconfont 图标文件（如果有）
- 后端：backend/ 目录，Node.js + Express，RESTful+MVC 风格，所有接口以 /api/ 为前缀，端口固定为 8617（学号 24001010617 后三位为 617）。
- 使用 express.static 托管 frontend/ 静态资源目录。
- 后端通过 cors 中间件开放全部跨域访问，本配置仅用于课程作业。
- 后端依赖安装：预先将 npm 源切换为国内镜像：npm config set registry https://registry.npmmirror.com
- 后端依赖安装：npm i 包名
- 数据库：MySQL（用户名 root、密码：****）
- 数据库凭据写入 backend/.env（变量名：DB_USER、DB_PASSWORD、DB_HOST、DB_NAME），不得出现在代码或 AGENTS.md 中；.env 同时加入 .gitignore
- 根据后端的要求自行建立和修改数据库表，每张表建立后，插入至少 8 条有真实业务意义的测试数据

## 命名与注释
- CSS 类名、JS 变量名、JS 函数名、数据库表名（及字段相关命名）一律以 wwm_ 开头
- 每个文件头部包含注释块：姓名：王伟民 | 学号：24001010617 | 时间：yyyy-mm-dd | 大模型：{本次使用的大模型名称}

## 记录文件（一律追加写入，禁止覆盖已有内容）
- wangweimin_prompt.md（项目根目录）：每次向 AI 发出开发指令后，追加记录：时间 | 提示词全文 | 大模型名称
- backend/wwm_interface.md：每次创建或修改接口后，追加：接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间
- backend/wwm_database.md：每次建表、改表或插入数据后，按执行顺序追加对应 SQL 语句（含测试数据的 INSERT），要求仅凭此文件即可在新机器上完整重建数据库
- 统一 JSON 响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，code=0 表示成功，非 0 表示失败

## 前端约定
- 服务器返回的数据和错误信息输出到浏览器控制台（console.log / console.error）；
- 新建 HTML 页面后，在 frontend/index.html 中追加超链接入口；文件名包含 detail 的页面除外
```

---

## 2026-11-19 19:45 | DeepSeek-V4.1-Flash

```
请初始化本项目：
1、git init + .gitignore（排除 node_modules、.env）+ 首次提交
2、按 AGENTS.md 规则创建前后端目录骨架、安装依赖、
3、创建前端首页 index.html，包括姓名王伟民、学号24001010617、项目名称、项目类别（自选、模仿），所有完成的 html 页面的超链接。有 canvas 背景动画。主体是页面链接导航。页面美观。
4、创建 readme.md，在根目录下，包括学号、姓名。
```

---

## 2026-11-19 19:50 | DeepSeek-V4.1-Flash

```
创建运行后台的 bat 文件，放在项目根目录：
1、自动切换到 backend 目录再启动（用 %~dp0，双击时不受当前路径影响）；
2、使用 chcp 65001 避免中文日志乱码；
3、启动命令与 package.json 中的脚本保持一致；
4、结尾加 pause，出错时窗口不关闭。
```

---

## 2026-11-19 19:55 | DeepSeek-V4.1-Flash

```
在 frontend/ 下创建 database.html：
1、页面有用户名、密码两个输入框，默认用户名 root，密码默认 7166，一个"测试连接"按钮；
2、点击后调用后端接口 /api/db-test，把用户名密码发给后端；
3、后端用 mysql2 尝试连接 MySQL，成功返回 { code:0, msg:"数据库连接成功", data:{ 数据库版本 } }，失败返回 code 非 0 和错误信息；
4、前端把结果显示在页面上：成功用绿色，失败用红色，同时在控制台输出；
5、数据库凭据从 backend/.env 读取，不要写死在代码里；
6、完成后在 frontend/index.html 加上本页面的超链接入口。
```

---

## 2026-11-19 20:00 | DeepSeek-V4.1-Flash

```
完成科技新闻列表页面：
1、在 MySQL 中建表 wwm_news，字段包含：id、title、summary、content、source、publish_time、cover_img；
2、插入至少 8 条真实的科技新闻测试数据；
3、后端提供 GET /api/news 接口，返回全部新闻（按发布时间倒序），统一 JSON 格式 { code, msg, data }；
4、新建 frontend/news.html，页面顶部显示当前调用的接口地址，下方以列表展示新闻标题、摘要、来源、时间；
5、数据用 fetch 获取，控制台输出返回数据；
6、把建表与插入数据的 SQL 追加写入 backend/wwm_database.md，接口信息追加写入 backend/wwm_interface.md，本次提示词追加写入 wangweimin_prompt.md；
7、在 frontend/index.html 增加入口链接。
```

---

## 2026-11-19 20:05 | DeepSeek-V4.1-Flash

```
完成图文列表页面：
1、在 MySQL 中新建表 wwm_gallery，字段：id、title、description、img_url、category、create_time，插入至少 8 条测试数据；
2、后端提供 GET /api/gallery 接口，返回全部图文数据；
3、新建 frontend/gallery.html，页面顶部显示接口地址，下方用网格布局展示"上图下文"卡片：图片、标题、描述；
4、图片加载失败时显示占位色块，不要出现破图图标；
5、页面适配手机宽度；
6、记录写入 backend/wwm_database.md、backend/wwm_interface.md 和 wangweimin_prompt.md，并在首页加入口。
```

---

## 2026-11-19 20:10 | DeepSeek-V4.1-Flash

```
https://spontaneous-valkyrie-4e4229.netlify.app/fullstack-init-lesson 仔细看里面的要求 把所有wangyao改为wangweimin 所有wy改为wwm 我的学号是24001010617 密码是7166 姓名是王伟民
```

---

## 2026-11-19 21:10 | DeepSeek-V4.1-Flash

```
好的，按这个方案改（database.html 密码框默认填入 wwm123）
```

---

## 2026-11-19 21:20 | DeepSeek-V4.1-Flash

```
我swiper
```

---

## 2026-11-23 13:30 | DeepSeek-V4.1-Flash

```
https://spontaneous-valkyrie-4e4229.netlify.app/llm-app-lesson 仔细看里面的要求 需要什么东西跟我说
```

---

## 2026-11-23 13:40 | DeepSeek-V4.1-Flash

```
sk-****（硅基流动 API Key，已脱敏）
```

> 说明：本次按《大模型应用 · 全栈接入》课程要求，在既有全栈项目上新增
> `POST /api/chat`、`GET /api/chat/config` 两个接口，以及 chat.html（AI 聊天）与
> service.html（中华美食街在线客服）两个页面，Key 仅写入 backend/.env。

---

## 2026-11-23 13:55 | DeepSeek-V4.1-Flash

```
sk-****（七牛云 API Key，已脱敏）
```

> 说明：将七牛云 Key 填入 backend/.env 的 QINIU_API_KEY，重启后端后
> /api/chat/config 返回两个平台均可用，平台下拉热切换验证通过。

---

## 2026-11-23 14:05 | DeepSeek-V4.1-Flash

```
好的，开始测试任务二
```

> 说明：用客服 system 人设测试 5 个问题（3 个该答、2 个该拒），5/5 通过。

---

## 2026-11-23 14:15 | DeepSeek-V4.1-Flash

```
好的，按这个方案微调提示词
```

> 说明：在 service.html 的 system 提示词中补充「回答三类问题时不要附加拒绝话术」，
> 修复了正常问题结尾多一句引导留言的瑕疵，重测 5 个问题全部干净通过。

---

## 2026-11-23 14:25 | DeepSeek-V4.1-Flash

```
好的，把真实数据写进提示词
```

> 说明：把营业时间（10:00-22:00，节假日不休）、招牌菜（麻辣香锅/水煮鱼/糖醋里脊）、
> 配送范围（三环内、满 30 元起送、配送费 5 元）写进 system 提示词并强调不得编造，
> 解决同一问题多次回答不一致的幻觉问题，重测 7 个问题全部稳定一致。

---

## 2026-11-23 14:40 | DeepSeek-V4.1-Flash

```
完成知识库文件上传功能，构建2个知识库文件，完成基于知识库的问答，支持doc和docx，ppt，完成知识库管理（RAG）：基于本地文件（如 PDF/TXT）上传、解析，构建专属自动客服或问答系统，包括知识库文件上传模块。在控制台输出发送给大模型的数据和接受自大模型的数据。完成图像识别功能，上传图片，返回该图片的描述，使用已有的api-key和模型。实现一个语音识别的功能，使用七牛的Qwen-Audio-3.0-ASR-Flash模型，输入语音，输出文字。
```

> 说明：新增 RAG 知识库（上传/解析/分块/向量化/检索问答/删除）、图像识别、语音识别三块能力，
> 共 6 个接口 + 3 个页面；构建 2 个知识库文件；图像用 Qwen/Qwen3-VL-32B-Instruct，
> 语音用 qwen-audio-3.0-asr-flash（小写 id 才可用）。


---

## 2026-12-03 | DeepSeek-V4.1-Flash

```
仔细看里面的规则要求，选题是波点音乐，里面添加我的个人信息（姓名：王伟民，学号：24001010617，班级：计算机 24006），按照要求仔细做。
```

> 说明：按《高级网页设计I 三级项目实验指导书》完成波点音乐项目开发——前台 8 页
> （首页/列表/详情/登录/注册/个人中心/搜索/关于），后端 20+ 接口（歌曲、歌单、
> 收藏、评论、用户、后台统计与 CRUD），后台管理 3 实体（歌曲/歌单/用户）含搜索分页，
> 仪表盘 Canvas 柱状图与饼图；扩展 AI 封面识别、听歌识曲、大模型音乐推荐；
> 全部类名/变量/函数/表名以 wwm_ 开头，资源本地化，无第三方框架与 CDN。

---

## 2026-12-07 | DeepSeek-V4.1-Flash

```
仔细阅读里面的要求，完成这个三级项目报告，里面需要的截图帮我截图一下。
```

> 说明：解析《高级网页设计I 三级项目报告2026.doc》模板结构，逐项填写项目信息表；
> 使用无头浏览器（Edge + CDP）按移动端 393px / 桌面端 1440px 采集页面实现图、
> 接口测试、数据库表与测试数据、项目目录、提示词记录、Git 提交记录与 AI 工具使用截图；
> 修复截图中发现的封面路径、饼图图例、评论时间格式、AI 对话参数等问题后重新采集，
> 最终将截图按模板章节插入报告并补充"三、AI 使用说明与项目总结"。


## 2026-12-07 | DeepSeek-V4.1-Flash

```
再帮我完善完善我的三级项目
```

> 说明：补齐前台 16 个页面、后台 5 个页面及公共 CSS/JS 共 19 个文件头注释中的"大模型"字段，
> 使姓名/学号/时间/大模型四项齐全；扫描全站本地超链接与静态资源引用，除动态模板路径外未发现失效链接；
> 梳理发现 frontend 下仍保留 5 个非本项目页面（service/news/gallery/kb/database，中华美食街主题），
> 待确认后决定是否清理。


## 2026-12-07 14:51 | DeepSeek-V4.1-Flash

```
按方案 A 清理残留页面并重新打包
```

> 说明：删除 frontend 下 service/news/gallery/kb/database 5 个"中华美食街"残留页面及 4 个配套 JS；
> 删除 backend 对应控制器 3 个、模型 3 个、kb 初始化脚本与 kb_samples；
> 移除 /api/kb/* 路由与未使用的 4 个 npm 依赖，同步 package-lock；
> 删除 4 个未被页面引用的历史 JS（wwm_index/wwm_chat/wwm_vision/wwm_asr）；
> 在接口文档与数据库文档追加清理记录后重新打包到桌面。


## 2026-12-09 08:41 | DeepSeek-V4.1-Flash

```
帮我重新截图并替换进报告
```

> 说明：清理残留页面后项目目录结构变化，重新截取目录结构截图。
> 用无头 Edge 渲染 1500x1955 深色终端风格目录树（与原图比例一致），
> 以 MD5 比对定位 docx 中 word/media/image8.png，原位替换为新截图（保持尺寸不变避免 VML 拉伸）。
> 替换后校验：zip 完整、image8 MD5 一致、rId14 引用正常、文档 14 页不变。


## 2026-12-10 13:33 | DeepSeek-V4.1-Flash

```
主页数据过于简单 再添加点精准的数据进去
```

> 说明：首页新增"新歌速递"区块与播放量展示，推荐歌单由 6 个增至 8 个；
> 数据库新增 8 首真实歌曲（七里香、演员、成都、泡沫、突然好想你、消愁、追光者、董小姐）、
> 3 个主题歌单、4 条评论，并修正"起风了"作者与部分歌曲时长；
> 列表接口新增 sort=new 排序，文档同步追加 SQL 与接口说明。


## 2026-12-10 13:36 | DeepSeek-V4.1-Flash

```
管理员和用户的登录需要区分
```

> 说明：wwm_users 表新增 role 字段（admin/user）；token 载荷加入角色并新增管理员鉴权中间件；
> 新增 /api/admin/login（仅管理员可登录），/api/user/login 拒绝管理员账号；
> 后台全部 /admin/* 接口改为管理员权限校验；后台登录页改调 /admin/login，
> 后台页面守卫校验 role，用户管理页新增"角色"列展示管理员/普通用户标签。


## 2026-12-10 13:38 | DeepSeek-V4.1-Flash

```
帮我演示一下后台的用户管理功能
```

> 说明：演示后台用户管理（列表/搜索/新增/删除），并修复用户表格中头像相对路径裂图、
> 注册时间显示 ISO 字符串的问题，统一为 yyyy-MM-dd HH:mm 格式。


## 2026-12-10 13:44 | DeepSeek-V4.1-Flash

```
帮我重新截图并替换进报告
```

> 说明：因首页数据增强与后台角色区分，重新采集并替换报告中的 3 张图：
> 首页原图+实现对比图（1592x1317）、首页双列长图（1592x1822）、后台仪表盘+歌曲管理组合图（2160x2720）；
> 使用 CDP 无头 Edge 动态视口采集长图与后台页面，按原尺寸重建合成图后原位替换 docx 媒体文件，
> 校验 image1/image2/image12 的 MD5 与源图一致、zip 完整性通过。


## 2026-12-10 13:46 | DeepSeek-V4.1-Flash

```
每次的改动都要帮我提交到github上
```

> 说明：将本次全部改动提交为 2be3c8b 并推送到 Gitee origin/main；
> 新增 github 远程（1321338501-dotcom/wangweimin），但本机访问 GitHub 443 端口超时（能建立连接、无响应），
> 待网络代理可用后再补推 GitHub；已把该提交约定记录到项目记忆中。


## 2026-12-10 13:48 | DeepSeek-V4.1-Flash

```
帮我修正提交信息里的错别字
```

> 说明：将提交 2be3c8b 的说明由「食材残留页面」修正为「美食街残留页面」，
> 使用 commit --amend 重写并用 --force-with-lease 推送 Gitee，新提交为 f71edde。


## 2026-12-10 13:51 | DeepSeek-V4.1-Flash

```
好的，网络恢复后补推 GitHub
```

> 说明：网络恢复后补推 GitHub。HTTPS 凭据属于 Vmin-min 导致 403，改用本机 SSH 密钥（对应 1321338501-dotcom）；
> 远端 main 为旧项目提交 e36c363，为避免覆盖，将本地 main 推送为新分支 fullstack（e778973），未改动远端 main。


## 2026-12-10 13:53 | DeepSeek-V4.1-Flash

```
好的，执行吧
```

> 说明：经确认选择强制覆盖 GitHub main，使用 --force-with-lease 将 main 由 e36c363 更新为 ff9a0ad，
> 旧提交仍保留在 GitHub 历史中可恢复；fullstack 分支同步保留。


## 2026-12-10 13:56 | DeepSeek-V4.1-Flash

```
帮我检查并调整 GitHub Pages 设置
```

> 说明：检查发现 Pages 原以 Jekyll 渲染 readme.md，旧 /class 页面已 404；
> 经确认新增根目录 index.html 作为静态项目展示页（项目简介/功能/截图/技术/接口/运行说明），
> 并新增 assets/pages 下 6 张截图资源，推送到 Gitee 与 GitHub，由 Pages 自动发布。


## 2026-12-10 14:17 | DeepSeek-V4.1-Flash

```
再多添加几个页面 页面太少了 参考一下波点音乐的这个截图
```

> 说明：参考截图新增 5 个前台页面 —— player.html（黑胶播放器）、rank.html（三榜）、
> library.html（乐库分类与歌手）、radio.html（私人电台随机推荐）、mall.html（金币商城）；
> 同步补充 chips/播放器/榜单/商城等样式，首页新增“更多功能”入口；
> search.html 支持 keyword 参数；展示页新增 3 张截图并更新页面数量。


## 2026-12-10 14:20 | DeepSeek-V4.1-Flash

```
请为新增页面补充单元测试
```

> 说明：新增 backend/tests/wwm_pages.test.js，使用 Node 内置 node:test 编写 9 个用例：
> 页面头注释/公共脚本/CDN 规范检查、5 页可访问性、歌曲列表与详情、榜单排序、分类筛选、
> 搜索、收藏未登录 401 与登录后收藏闭环；package.json 增加 npm test 脚本，readme 补充测试说明。


## 2026-12-10 14:29 | DeepSeek-V4.1-Flash

```
根据关键词提供相应的图片粘贴上去  歌曲需要播放按钮 按下按钮开始播放歌曲 再多添加歌曲歌手 搜索能搜到的东西太少了 我要求能搜到每一位歌手的每一首歌 这些歌都能正常播放
```

> 说明：曲库扩充至 79 首 / 19 位歌手；按歌名关键词生成 SVG 主题封面；
> 为每首歌生成约 10 秒本地 WAV 试听音频；列表统一增加播放按钮并在公共脚本中实现迷你播放条；
> 播放页改为真实音频播放；搜索页结果上限提升至 50；新增 3 个单元测试并全部通过。


## 2026-12-10 14:32 | DeepSeek-V4.1-Flash

```
请为新增的播放功能补充更多单元测试用例
```

> 说明：新增 backend/tests/wwm_player.test.js（10 个用例）——播放按钮生成、播放/暂停切换、
> 切歌地址、播放量格式化、WAV 头与时长/非静音校验、播放页结构、事件委托与样式；
> 使用 vm + DOM/Audio 桩在 Node 中直接运行公共脚本；全部 22 个用例通过。


## 2026-12-10 14:45 | DeepSeek-V4.1-Flash

```
首页的图片根据关键词换成符合实际的图片 比如周杰伦精选就放一个周杰伦的专辑页面上去
```

> 说明：9 个歌单封面替换为真实专辑封面（周杰伦《我很忙》《范特西》、Beyond《命运派对》、
> 陈奕迅《认了吧》《The Line-Up》、孙燕姿《The Moment》、赵雷《赵小雷》、邓紫棋《新的心跳》、
> 五月天《后青春期的诗》），保存于 frontend/images/playlists/，同步更新数据库与文档。


## 2026-12-11 08:32 | DeepSeek-V4.1-Flash

```
把所有单曲的页面都换成真实的单曲图片
```

> 说明：79 首歌曲封面全部替换为真实专辑封面（保存于 frontend/images/songcovers/）；
> 按歌手与专辑逐首核对映射，补充下载《周杰伦的床边故事》《自定义》《唱游》《U87》
> 《知足 最真杰作选》《孙燕姿 同名专辑》6 张缺失封面，并修正 9 首错配封面；
> 同步更新数据库、建表种子数据、公共播放器与播放页的默认封面，新增封面校验脚本。

