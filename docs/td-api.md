# TD 点赞按钮：接口与实现方式

> 「TD」是直播间/贴吧语境里的「退订」，在这里被借来当点赞用：按钮上是一个点赞图标 + `TD` + 全站累计点击数。
> 本文按仓库里的实现（[`src/pages/tz-sections/TdButton.jsx`](../src/pages/tz-sections/TdButton.jsx)）与线上接口实测结果整理。

---

## 一句话结论

| 项目 | 结论 |
| --- | --- |
| 接口地址 | `https://td.api.bomod.cn` |
| 服务形态 | 自建接口（nginx 反代 → 本机 Python 服务 → SQLite），不再是 Cloudflare Worker |
| 读取总数 | `GET /get`，返回 `{"value": 22341}` |
| 点一下计数 | `POST /hit`，返回同样的 `{"value": ...}` |
| 请求方式 | 浏览器原生 `fetch`，**无 body、无自定义请求头、无鉴权、无 Cookie** |
| 计数来源 | 自建服务上线时继承了旧 Worker（`api.zhcool520.xyz`）的总数，历史数字没有断档 |

没有用到第三方统计 SDK（不涉及 Umami / 百度统计 / Google Analytics 之类），就是自建的一对「读」和「加一」的 HTTP 接口。

---

## 前端怎么调的

### 1. 页面加载时读一次总数

```js
fetch(`${WORKER_URL}/get?_t=${Date.now()}`)
  .then((r) => r.json())
  .then((data) => {
    if (data.value === undefined) return
    countRef.current = Math.max(countRef.current, data.value)
    setCount(countRef.current)
    localStorage.setItem('tz_td_count_backup', String(countRef.current))
    setOffline(false)
  })
  .catch(() => setOffline(true))
```

要点：

- `?_t=${Date.now()}` 是**时间戳防缓存**参数；服务端本身也返回 `Cache-Control: no-store`，属于双保险。
- 用 `Math.max(...)` 而不是直接赋值，避免「本地已经点出来的数」被一个稍旧的服务端响应回退。
- 成功后把数字写进 `localStorage['tz_td_count_backup']`，作为下次进站、接口不可用时的初始值。

### 2. 点击时先本地 +1，再异步上报

```js
const next = countRef.current + 1
countRef.current = next
setCount(next)                 // 乐观更新：数字立刻变
setClicks((list) => [...list.slice(-8), { id, x, y }])  // +1 飘字 / 波纹

fetch(`${WORKER_URL}/hit?_t=${Date.now()}`, { method: 'POST' })
  .then((r) => r.json())
  .then((data) => {
    if (data.value === undefined) return
    countRef.current = Math.max(countRef.current, data.value)  // 用服务端值校正
    setCount(countRef.current)
    localStorage.setItem('tz_td_count_backup', String(countRef.current))
    setOffline(false)
  })
  .catch(() => setOffline(true))
```

要点：

- **乐观更新（optimistic UI）**：不等网络返回就把数字和动画做掉，连点也不会卡。
- `POST` 请求没有 body、也没有 `Content-Type` 等自定义头，属于 CORS 里的**简单请求**，浏览器不会先发 `OPTIONS` 预检，少一个 RTT。
- 服务端返回后仍然用 `Math.max` 校正；连点时多个响应乱序回来也不会把数字改小。
- 失败只是把 `offline` 置为 `true`（按钮上多一个金色小圆点，`title` 变成「离线计数（服务端不可达）」），不打断交互。

### 3. 里程碑提示走的是本地计数，不占接口

按钮上的数字是**全站总数**，而里程碑（10 / 50 / 100 / 200 / 500 / 1000 …）按**当前访问者自己点过的次数**触发：

```js
const MILESTONES = [10, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000]
```

自己点过的次数存在 `localStorage['tz_td_streak_backup']`，跨阈值时弹 Toast + 按钮上方气泡 + 一串流星背景，**完全不经过服务端**。所以：清掉 localStorage，里程碑会从头再走一遍；换设备/换浏览器同理。

---

## 接口契约（实测）

实测时间：2026-12-26（UTC），只发了读请求与 `OPTIONS`，**没有真的 POST 去加一**（避免污染线上总数）。

### `GET /get`

```
HTTP/2 200
content-type: application/json; charset=utf-8
access-control-allow-origin: *
access-control-allow-methods: GET, POST, OPTIONS
access-control-allow-headers: *
access-control-max-age: 86400
cache-control: no-store

{"value":22341}
```

### `POST /hit`

```js
fetch('https://td.api.bomod.cn/hit', { method: 'POST' })
// → {"value": <自增后的总数>}
```

- 前端只读 `data.value`，返回结构与 `/get` 一致。
- 每次 `/hit` 服务端会额外记一条明细（时间 / 天 / IP / UA / Referer），供管理门户做趋势统计，不影响接口响应。

### 其它

| 请求 | 结果 |
| --- | --- |
| `OPTIONS /get`、`OPTIONS /hit` | `204 No Content`，带 CORS 头 |
| `GET /` | `404` |
| `GET /nope` | `404` |
| `GET /stats` | 公网 `404`（只允许本机回环访问，给管理门户用） |

即对外只开放 `/get` 和 `/hit` 两个路径，其余一律 404。

---

## 这套方式的取舍

**优点**

- 极轻：一个 GET、一个 POST，没有 SDK、没有 Cookie、没有用户标识，页面首屏不被它拖住。
- 抗故障：接口挂了只是显示离线点位，计数退回本地值，页面功能不受影响。
- 计数不再依赖第三方服务：自建库用 `UPDATE ... SET value = value + 1 RETURNING value` 单条 SQL 原子自增，并发下不会因为「读-改-写」丢计数。
- 迁移成本极低：新接口与原 Worker 的形状、CORS、返回结构一致，前端只改了 `WORKER_URL` 一个常量。

**已知限制**

- **没有鉴权、没有防刷**：任何人都能直接 `curl -X POST https://td.api.bomod.cn/hit` 刷数字；这是「无账号体系 + 纯累计计数器」的固有代价，只适合当氛围数字，不适合当严肃指标。
- **数字只增不减**：没有取消/退订逻辑（叫「TD」但没有减一接口），点错了也无法回退。
- **前端并发靠 `Math.max` 兜底**：多个响应乱序时会以前端显示的最大值为准，可能与服务端真实值短暂不一致，刷新后对齐。
- **服务端不在本仓库**：接口代码、nginx 配置、数据库都在服务端维护，本文只描述前端依赖的接口契约。

---

## 以后要换接口怎么办

只要满足下面三点，`TdButton.jsx` 就只需要改 `WORKER_URL` 一行：

1. `GET /get` 与 `POST /hit` 返回 `{"value": number}`；
2. 带 `Access-Control-Allow-Origin: *`，允许 `GET, POST, OPTIONS`；
3. 不要求鉴权、不读 Cookie。

---

## 相关文件

- 按钮组件：[`src/pages/tz-sections/TdButton.jsx`](../src/pages/tz-sections/TdButton.jsx)
- 里程碑文案：同文件内的 `MILESTONES` / `MILESTONE_TEXT`
- 挂载位置：首屏 CTA 最后一个按钮（[`Hero.jsx`](../src/pages/tz-sections/Hero.jsx)）
- 说明补充：README「说明与注意事项」一节
