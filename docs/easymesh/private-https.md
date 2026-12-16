# 模块 05 · `private-https` 私有域名与真绿锁 HTTPS

> **前置依赖：`mesh-core`** · **可选：自有域名** · 模板路径：`packages/private-https/`

内网自托管服务只走 HTTP 或自签证书时，换新设备需要到处装根证书，且浏览器会禁用剪贴板 API、PWA 和部分 Web IDE 能力。本模块提供**零公网端口暴露 + 全端原生绿锁 HTTPS**。


## 一键发给 AI：给内网服务配上免装证书的真绿锁 HTTPS（无需手动克隆）

::: tip 需先有 `mesh-core` · 复制发给 AI 自动配 Caddy 与 DNS-01 证书
:::

```text
我想使用开源仓库 https://github.com/aetherbay/easymesh 中的 `packages/private-https` 模块，给我的内网自托管服务配上易记域名和浏览器原生信任的真 HTTPS（不暴露公网应用端口）。

请你自行克隆或读取该仓库，按以下流程协助我：
1. 阅读仓库的 AI_GUIDE.md 以及 packages/private-https/ 下的 SKILL.md、README.md、Caddyfile.example、acme-dns01.example.sh、Corefile.example 与 verify.sh；
2. 先向我了解：我有没有自有域名（托管在哪家 DNS 服务商，如 Cloudflare / 阿里云 / DNSPod）、云服务器是否在大陆（注意 ICP 备案边界）、以及我有哪些内网服务需要反代（服务名、内网 IP 与端口，是否含 WebSocket / SSE 流式服务）；
3. 确认域名规划后，帮我通过 DNS-01 签发自动续期的通配符证书、配置仅绑定私网 IP 的 Caddyfile（注意反代 Origin 和流式 flush_interval 避坑项），并用 verify.sh 逐项验收绿锁 HTTPS 连通性。
```

## 核心原理

1. **DNS-01 多通配符自动签发**：在云服务器使用 `acme.sh` + DNS API（Cloudflare / 阿里云 DNS / DNSPod 等）签发 EC-384 证书，单张证书即可覆盖 `example.com`、`*.example.com`、`*.ecs.example.com`、`*.mac.example.com`、`*.nas.example.com`——全程无需开放公网 80/443，到期自动续期并热重载 Caddy。
2. **Caddy 严格私网绑定**：所有内网站点均声明 `bind 10.88.1.10`，公网物理完全不可达。
3. **无域名兜底方案**：如果暂时不想买域名，可使用同目录的 `Corefile.example`（`*.mymesh.arpa`）配合内网 HTTP 反代过渡。

## 两个关键实战经验

::: warning 中国大陆云服务器（ECS）的 ICP 备案边界
- **纯内网流量（不受影响）**：通过 EasyTier / WireGuard 加密隧道访问 `10.88.1.10` 的真 HTTPS 内网站点，不经过公网明文/SNI 巡检，免备案即可长期稳定使用。
- **公网 Web 流量（必须备案）**：只要把未备案域名直接解析到大陆 ECS 公网 IP 并提供 HTTP/HTTPS 访问（哪怕是非标端口如 `:19787`），机房网关会通过 `Host` / `TLS SNI` 触发 `TCP RST` 拦截。公网 Web 入口需先完成 ICP 备案（或改用裸 IP / 海外节点）。
:::

::: tip 反代后端 WebSocket 报 403 / 4401？
当 Caddy 前端提供 HTTPS、后端服务（如运维终端控制台）仍监听明文 HTTP 且启用严格 `same_origin` 校验时，后端会将期望 `Origin` 算成 `http://{host}`。只需在对应反代块加上 `header_up Origin http://{host}` 即可瞬间修复。
:::

## 验收

```bash
bash packages/private-https/verify.sh https://home.example.com
```
