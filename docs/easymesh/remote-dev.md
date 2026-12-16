# 06 · `remote-dev`（T3 Code 远程 AI 编程工作站）

> **随时随地用轻薄本、iPad 或 iPhone 远程操作家里主力机上的 T3 Code**——所有代码、本地环境、模型调用与线程历史完全留在自己电脑上，**与桌面端 App 零冲突共享同一实时后端，且零公网端口暴露**。


## 一键发给 AI：搭建手机/平板/笔记本远程 T3 Code 工作站（无需手动克隆）

::: tip 需要 1 台常开主力机（Mac/Linux）+ `mesh-core`（手机平板另需 `mobile-tunnel`）
:::

```text
我想使用开源仓库 https://github.com/aetherbay/easymesh 中的 `packages/remote-dev` 模块，让我出门用笔记本、iPad 或手机也能随时远程操作家里电脑上的 T3 Code（且与桌面端零冲突共用后端、不暴露公网端口）。

请你自行克隆或读取该仓库，按以下流程协助我：
1. 阅读仓库的 SKILL.md、AI_GUIDE.md 以及 packages/remote-dev/ 下的 SKILL.md、README.md、LaunchAgent/systemd 模板、caddy-remote-dev.example 与 verify.sh；
2. 先向我确认：我跑 T3 Code 的主力机是什么系统（macOS 还是 Linux）、EasyTier 内网 IP 是多少、我打算用哪些设备远程访问（仅电脑，还是包含手机/iPad？如果还没装 mesh-core / mobile-tunnel / private-https 请顺便提醒我补齐），以及是否顺手挂载 Code-Server 或 New API；
3. 确认后在主力机部署仅绑定内网 IP 的 socat 零冲突桥接（绝不监听 0.0.0.0），在 Caddy 中配置带 flush_interval -1 的流式反代，并运行 verify.sh 完成端到端验收。
```

## 前置硬件与端侧依赖（关键）

| 条件 | 说明 |
| :--- | :--- |
| **常开主力机** | **必须** — 运行 T3 Code 的 Mac 或 Linux 电脑（算力和仓库均在本机） |
| **公网云服务器** | 仅用于组网中转（`mesh-core`），**不跑代码也不存数据** |
| **电脑端远程访问** | 仅需前置 **`03 · mesh-core`**（EasyTier 互联后即可访问） |
| **手机 / 平板远程访问** | 必须前置 **`03 · mesh-core` + `04 · mobile-tunnel`**（手机单 VPN 槽位需走 WireGuard 内网隧道） |
| **真绿锁 HTTPS** | **强烈推荐加装 `05 · private-https`** — 解锁 iOS Safari / Android Chrome 的**一键复制代码（Clipboard API）**、PWA 全屏图标与稳定的 WSS/SSE 长连接 |

## 核心设计：为什么不另起无头实例，而用 `socat` 零冲突桥接？

T3 Code 桌面端默认把本地服务监听在 `127.0.0.1:3773`。如果再强行多开一个进程容易抢端口或产生状态冲突；直接改监听 `0.0.0.0` 又会把高权限开发终端暴露给不可信的局域网。

我们的解法是在主力机上跑一个极轻量的 **`socat` 私网桥接**：
- 仅绑定 **EasyTier 虚拟网卡 IP（如 `10.88.1.2:3773`）**，转发至 `127.0.0.1:3773`；
- 家里电脑上聊到一半的 T3 Code 线程，出门在地铁上掏出 iPhone / iPad 打开 `https://t3.mac.<domain>` **无缝续聊**；
- 局域网和公网物理完全不可达。

```text
手机 / iPad (5G) ──► WireGuard/TCP (04) ──► ECS Caddy (10.88.1.10:443, flush_interval -1)
笔记本 (任意 Wi-Fi) ──► EasyTier P2P (03) ─┘
                                              │ 加密私网隧道
                                              ▼
                              主力机 socat (仅绑 10.88.1.2:3773)
                                              │ 本地回环
                                              ▼
                              T3 Code 桌面端后端 (127.0.0.1:3773)
```

## 快速部署

1. **主力机配置零冲突桥接**（模板在 `packages/remote-dev/`）：
   - **macOS**：安装 `socat`（`brew install socat`），套用 `t3-proxy.launchd.example.plist` 注册用户级 `LaunchAgent` 开机自启。
   - **Linux**：套用 `t3-proxy.systemd.example.service` 启用 `systemd` 守护进程。
2. **Caddy 流式反代**（如启用 `05 · private-https`）：
   - 套用 `packages/remote-dev/caddy-remote-dev.example`，**务必保留 `flush_interval -1`**，防止反向代理缓冲导致 AI 流式输出卡顿或断流。
   - 同套配置还可按需顺手挂载 **Code-Server**（浏览器 VS Code）与 **New API**（大模型聚合网关）。
3. **验证连通性**：
   ```bash
   WORKSTATION_MESH_IP=10.88.1.2 T3_HTTPS_URL=https://t3.mac.example.com bash packages/remote-dev/verify.sh
   ```

::: tip 带外兜底建议
如果外出时主力机上的 T3 Code 桌面端意外退出，只要配合 **`02 · rustdesk-relay`** 用手机远程点一下重启即可恢复（也可同时保留官方 T3 Connect 作为备用通道）。
:::
