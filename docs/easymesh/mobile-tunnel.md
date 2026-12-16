# 模块 04 · `mobile-tunnel` 手机单隧道无感回内网

> **前置依赖：`mesh-core`** · **推荐搭配：`proxy-hub`** · 模板路径：`packages/mobile-tunnel/`

iOS 和 Android 在系统层**同一时刻只能开启一个 VPN 槽位**。如果手机单独开 WireGuard App，就不能同时用 Clash；反之亦然。


## 一键发给 AI：配置手机/平板单 VPN 无感回内网（无需手动克隆）

::: tip 需先有 `mesh-core` · 复制发给 AI 自动生成密钥与客户端配置
:::

```text
我想在已有 EasyTier 组网的基础上，使用开源仓库 https://github.com/aetherbay/easymesh 中的 `packages/mobile-tunnel` 模块，让我的手机和平板在 5G 外网下无感访问内网服务，且不和代理软件冲突。

请你自行克隆或读取该仓库，按以下流程协助我：
1. 阅读仓库的 AI_GUIDE.md、packages/mobile-tunnel/ 下的 SKILL.md、README.md 与模板；如果我同时使用代理软件（Clash Mi / FLClash），也一并阅读 presets/mesh-proxy-bridge.md；
2. 先向我询问：我有几台手机/平板（分别是什么系统和客户端：纯 WireGuard、Clash Mi 还是 FLClash）、是否需要同时开启 sing-box TCP 备用隧道防 UDP 限速，以及我要访问哪些内网网段；
3. 确认方案后在云服务器部署 WireGuard + 防火墙桥接（及可选 TCP 备用），为每台移动设备生成独立密钥配置（私钥仅存本地），运行 verify.sh 验收，并明确提醒我手机客户端里需要关闭的避坑开关。
```

## 设计方案

1. **云端同命名空间桥接**：在云服务器的 `easytier` 容器网络命名空间内（`network_mode: "service:easytier"`）部署 **WireGuard（`51820/UDP`）**，通过 `iptables MASQUERADE` 自动桥接手机网段 `10.88.2.0/24` 与内网 `10.88.1.0/24` + 家庭网段 `192.168.31.0/24`。
2. **sing-box TCP 备用隧道（`51820/TCP`）**：校园网/运营商偶尔阻断 UDP 时，由 Shadowsocks TCP 备用链路自动接管，且服务端路由规则**严格封禁公网出口**（仅放行内网 CIDR），避免被误当作公网代理节点。
3. **双模式客户端接入**：
   - **纯内网模式（配方 3）**：直接把 `mobile-peer.example.conf` 导入 WireGuard 官方 App（`AllowedIPs` 仅写内网网段，不影响正常上网）。
   - **融合代理模式（配方 4 / 5 / 6）**：把 WireGuard + sing-box TCP 节点内嵌进 Mihomo / Clash 的 `Intranet-Mesh` 故障转移组，一个 VPN 同时完成「回内网 + 科学分流」。

## 移动端避坑要点

- **FLClash（Android）**：务必在 VPN 设置中**关闭「绕过私有网络 / 绕过局域网」**。
- **Clash Mi（iOS）**：务必保持 **「TUN 覆写」与「DNS 覆写」关闭**（若开启 DNS 覆写，需显式开启 `use-hosts`），否则订阅内置的内网 `hosts` 映射会失效。

## 验收

```bash
bash packages/mobile-tunnel/verify.sh my-cloud
```
