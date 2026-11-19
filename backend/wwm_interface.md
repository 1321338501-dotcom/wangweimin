# 接口记录 · wwm_interface.md

> 每次创建或修改接口后追加记录，禁止覆盖。统一响应格式 `{ code, msg, data }`，`code=0` 表示成功。

---

## 2026-11-19 20:10 · GET /api/health

- **路径**：`GET /api/health`
- **请求参数**：无
- **响应示例**：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "wwm_name": "王伟民",
    "wwm_student_id": "24001010617",
    "wwm_port": 8617,
    "wwm_node": "v24.20.0",
    "wwm_database": "connected",
    "wwm_time": "2026-11-19T12:10:00.000Z"
  }
}
```

- **说明**：服务健康检查，顺带检测数据库连接状态（connected / disconnected）。

---

## 2026-11-19 20:10 · POST /api/db-test

- **路径**：`POST /api/db-test`
- **请求参数**（JSON）：

```json
{ "username": "root", "password": "******" }
```

- **成功响应**：

```json
{ "code": 0, "msg": "数据库连接成功", "data": { "wwm_version": "8.0.46" } }
```

- **失败响应**（HTTP 200，业务 code 非 0）：

```json
{ "code": 1, "msg": "数据库连接失败：Access denied for user 'root'@'localhost'", "data": null }
```

- **说明**：使用页面传来的用户名密码通过 mysql2 直连 MySQL，仅用于课程作业的连接测试。

---

## 2026-11-19 20:10 · GET /api/news

- **路径**：`GET /api/news`
- **请求参数**：无
- **响应示例**：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "total": 8,
    "list": [
      {
        "id": 1,
        "title": "国产大模型集体降价，推理成本一年下降约 70%",
        "summary": "多家厂商下调 API 价格，长文本与多模态调用成本同步走低。",
        "content": "价格战背后是推理芯片、量化和批处理调度三项工程优化同时落地。",
        "source": "36氪",
        "cover_img": "images/news-1.jpg",
        "publish_time": "2026-11-18T01:20:00.000Z"
      }
    ]
  }
}
```

- **说明**：读取 MySQL 表 `wwm_news`，按 `publish_time` 倒序返回全部记录。

---

## 2026-11-19 20:10 · GET /api/gallery

- **路径**：`GET /api/gallery`
- **请求参数**：无
- **响应示例**：

```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "total": 8,
    "list": [
      {
        "id": 1,
        "title": "校园晨光",
        "description": "清晨的教学楼，阳光顺着长廊一路铺到门口。",
        "img_url": "images/gallery-1.jpg",
        "category": "校园",
        "create_time": "2026-11-18T00:10:00.000Z"
      }
    ]
  }
}
```

- **说明**：读取 MySQL 表 `wwm_gallery`，按 `create_time` 倒序返回全部图文数据。
