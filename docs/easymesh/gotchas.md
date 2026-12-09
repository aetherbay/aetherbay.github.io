# 实战避坑清单 & AI Skill

下面每一条都是我们在真实多端生产环境中踩过的坑，已同步写入 `easymesh` 仓库的 `AI_GUIDE.md` 与 `SKILL.md` 作为 AI 施工时的硬性规则：

| # | 踩坑现象 | 根因与解法 |
| :--- | :--- | :--- |
| 1 | **iPhone / 手机端打不开 `*.mymesh.arpa`** | 移动端代理的 `fake-ip-filter` 若盲目排除内网后缀但系统未把 DNS 指向 `10.88.2.1`，会导致解析失败。务必在真机 5G 下实测 DNS 与 HTTP 连通性。 |
| 2 | **Sub-Store 拉某机场报 `422 NO_COMPATIBLE_NODES`** | 部分机场对默认 UA 不返回 ClashMeta 节点，在 Sub-Store 该订阅中显式指定 `ua: mihomo/2.0.0` 即可。 |
| 3 | **Mihomo 热重载或 API 报 `HTTP 400`** | 策略组名称中包含 4 字节 Emoji 容易触发部分管理端/API 解析异常，统一使用纯中英文名称（如 `Daily`、`AI-Route`、`日常上网`）。 |
| 4 | **Caddy 反代某内网应用 POST 报 `403`** | 后端应用做了 `Host`/`Origin`/`Referer` 校验，在 Caddyfile 中按需 `header_up` 重写这三个请求头。 |
| 5 | **Docker 端口映射 `127.0.0.1:13001:3001` 宿主机连不上** | 容器内进程默认监听了 `127.0.0.1` 而非 `0.0.0.0`，给容器传入 `HOST=0.0.0.0` 即可。 |
| 6 | **密钥/订阅链接意外泄露到 GitHub** | 所有 `.env`、`topology.yaml`、`*.conf` 必须在 `.gitignore` 中排除，并开启 GitHub **Secret Scanning + Push Protection**。 |

## 安装 EasyMesh AI Skill

如果你使用的是支持 Agent Skills 的 AI 工具，可以直接把仓库里的 [`SKILL.md`](https://github.com/aetherbay/easymesh/blob/main/SKILL.md) 放进本地技能目录，然后直接对 AI 说：

> 「按 EasyMesh 蓝图帮我从零规划并部署一套内网与代理系统。」
