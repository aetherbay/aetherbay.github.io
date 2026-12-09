# Phase 1 · EasyTier 组网与内网域名

本阶段目标：让你的云服务器、电脑和 NAS 组成一张加密内网（`10.88.0.0/24`），并能通过干净的内网域名（如 `http://ui.nas.mymesh.arpa`）访问所有服务，且**不在公网暴露任何应用端口**。

## 1. 网段规划建议

| 设备 | 角色 | 内网 IP | 说明 |
| :--- | :--- | :--- | :--- |
| 云服务器 (`ecs`) | 中转 + DNS + Caddy | `10.88.0.1` | 唯一需要公网 IP 的节点 |
| 主力 Mac (`mac`) | 工作站 | `10.88.0.2` | P2P 直连优先 |
| Windows (`win`) | 工作站 | `10.88.0.3` | P2P 直连优先 |
| 家庭 NAS (`nas`) | 存储与自建服务 | `10.88.0.10` | 内网零端口映射 |

## 2. 云端核心组件

仓库 `templates/phase1-mesh/` 提供了完整模板：
- `docker-compose.example.yml`：启动 EasyTier、CoreDNS 与 Caddy。
- `Corefile.example`：**仅绑定 `10.88.0.1` 与 `10.88.2.1` 的 53 端口**，将 `*.mymesh.arpa` 泛解析到 `10.88.0.1`。
- `Caddyfile.example`：**仅绑定内网接口 80 端口**，按子域名将流量反向代理到云端本机或经由 EasyTier 转发到 Mac / NAS。

::: warning 安全提醒
CoreDNS 与 Caddy **千万不要绑定公网 `0.0.0.0`**，否则你的内网服务会直接暴露在公网。务必使用 `bind 10.88.0.1 10.88.2.1`。
:::

## 3. 阶段验收

在已接入 EasyTier 的电脑上运行：

```bash
./verify/verify-phase1-mesh.sh mymesh.arpa 10.88.0.1
```

确认网关 Ping 通、CoreDNS 返回 `10.88.0.1`、Caddy 返回正常 HTTP 状态码后，即可进入 [Phase 2](/easymesh/phase-2-wireguard)。
