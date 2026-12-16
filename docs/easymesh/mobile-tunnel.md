# 模块 03 · `mobile-tunnel` 手机单隧道无感回内网

> **前置依赖：`mesh-core`** · **推荐搭配：`proxy-hub`** · 模板路径：`packages/mobile-tunnel/`

iOS 和 Android 在系统层**同一时刻只能开启一个 VPN 槽位**。如果手机单独开 WireGuard App，就不能同时用 Clash；反之亦然。

## 设计方案

1. **云端同命名空间桥接**：在云服务器的 `easytier` 容器网络命名空间内（`network_mode: "service:easytier"`）部署 **WireGuard（`51820/UDP`）**，通过 `iptables MASQUERADE` 自动桥接手机网段 `10.88.2.0/24` 与内网 `10.88.1.0/24` + 家庭网段 `192.168.31.0/24`。
2. **sing-box TCP 备用隧道（`51820/TCP`）**：校园网/运营商偶尔阻断 UDP 时，由 Shadowsocks TCP 备用链路自动接管，且服务端路由规则**严格封禁公网出口**（仅放行内网 CIDR），避免被误当作公网代理节点。
3. **双模式客户端接入**：
   - **纯内网模式（配方 B）**：直接把 `mobile-peer.example.conf` 导入 WireGuard 官方 App（`AllowedIPs` 仅写内网网段，不影响正常上网）。
   - **融合代理模式（配方 C/D）**：把 WireGuard + sing-box TCP 节点内嵌进 Mihomo / Clash 的 `Intranet-Mesh` 故障转移组，一个 VPN 同时完成「回内网 + 科学分流」。

## 移动端避坑要点

- **FLClash（Android）**：务必在 VPN 设置中**关闭「绕过私有网络 / 绕过局域网」**。
- **Clash Mi（iOS）**：务必保持 **「TUN 覆写」与「DNS 覆写」关闭**（若开启 DNS 覆写，需显式开启 `use-hosts`），否则订阅内置的内网 `hosts` 映射会失效。

## 验收

```bash
bash packages/mobile-tunnel/verify.sh my-cloud
```
