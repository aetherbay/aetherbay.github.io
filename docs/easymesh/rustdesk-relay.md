# 02 · `rustdesk-relay`（独立私有远程桌面中继）

> **零 VPN / 零组网依赖**。5 分钟在入门云服务器上搭起独享不限速、强制密钥鉴权的 RustDesk 私有中继节点（`hbbs` + `hbbr`），既可单独做高速远程桌面，也是整个网络体系最稳的**带外应急救砖通道**。


## 一键发给 AI：5 分钟部署私有 RustDesk 远控中继（无需手动克隆）

::: tip 仅需 1 台入门公网 VPS · 复制发给 AI 即可全程代劳
:::

```text
我想单独部署开源仓库 https://github.com/aetherbay/easymesh 中的 `packages/rustdesk-relay` 模块，在我的公网云服务器上搭建一个强制密钥鉴权（-k _）的私有 RustDesk 中继，不需要安装组网或代理模块。

请你自行克隆或读取该仓库，按以下流程协助我：
1. 阅读仓库的 AI_GUIDE.md 以及 packages/rustdesk-relay/ 下的 SKILL.md、README.md、docker-compose.example.yml 与 verify.sh；
2. 先向我询问：云服务器的 SSH 连接方式、公网 IP（或是否打算绑定域名如 rd.example.com）、以及我准备在哪些电脑/手机上安装 RustDesk 客户端；
3. 提醒我放行云安全组端口（21115-21117/TCP、21116/UDP），帮我部署 hbbs/hbbr 并读取公钥 id_ed25519.pub（严禁泄露私钥），运行 verify.sh 验收，并给出电脑端（被控/主控）和手机端的填写参数。
```

## 硬件与端侧边界

- **公网云服务器**：**必须**（极轻量，两容器合计仅占 **~7 MiB 内存**，99 元/年小鸡绰绰有余）。
- **常开电脑**：仅需被控端保持开机并设置固定无人值守密码。
- **域名要求**：可选（配 `rd.example.com` A 记录解耦 IP，不走 HTTP/HTTPS，**无需 ICP 备案**）。
- **电脑端 vs 移动端**：
  - **电脑端**：既可做被控端（安装系统服务 + 无人值守密码）也可做主控端；
  - **移动端（iPhone / Android / iPad）**：主作应急主控端，**完全不依赖 EasyTier / Clash / WireGuard 状态**——哪怕 VPN 配崩了，掏出手机依然能秒连家里电脑把网络修好。

## 防火墙需放行端口

| 端口 | 协议 | 用途 |
| :--- | :--- | :--- |
| `21115` | TCP | NAT 类型测试 |
| `21116` | TCP + UDP | ID 注册、心跳与打洞 |
| `21117` | TCP | 中继流量（`hbbr`） |
| `21118–21119` | TCP | 可选 Web 客户端 |

## 一键部署与密钥鉴权（必加 `-k _`）

模板位于 `packages/rustdesk-relay/docker-compose.example.yml`：

```bash
export RELAY_PUBLIC_HOST="203.0.113.10"   # 或 rd.example.com
docker compose -f packages/rustdesk-relay/docker-compose.example.yml up -d
cat ./rustdesk-data/id_ed25519.pub
```

::: warning 安全红线：务必保留 `-k _`
如果不加 `-k _`，你的公网中继会被全网扫描器发现并白嫖带宽；开启 `-k _` 后，客户端必须同时填入你的 `id_ed25519.pub` 公钥才能连入，彻底杜绝陌生人蹭流量。
:::

## 客户端配置（全端通用）

打开 RustDesk **设置 → 网络 → ID/中继服务器**：
- **ID 服务器**：填入 `<RELAY_PUBLIC_HOST>`
- **中继服务器**：填入 `<RELAY_PUBLIC_HOST>`
- **Key**：粘贴 `./rustdesk-data/id_ed25519.pub` 的完整内容

运行 `bash packages/rustdesk-relay/verify.sh` 即可自动校验容器、端口与公钥状态。
