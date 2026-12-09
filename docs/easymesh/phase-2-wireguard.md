# Phase 2 · 手机端 WireGuard 无缝接入

手机端长期运行全功能 Mesh 客户端往往耗电偏高且容易被系统杀后台。本阶段在云中转机上启用 **WireGuard 网关（`10.88.2.0/24`）**，通过内核 NAT 桥接进 EasyTier 网段（`10.88.0.0/24`），实现手机 5G/Wi-Fi 随时秒进内网。

## 1. 关键设计：分流隧道（Split-Tunnel）

在手机端 WireGuard 配置中，**`AllowedIPs` 只写 `10.88.0.0/16`**，绝不写 `0.0.0.0/0`：

```ini
[Interface]
PrivateKey = <MOBILE_WG_PRIVATE_KEY>
Address = 10.88.2.2/32
DNS = 10.88.2.1

[Peer]
PublicKey = <CLOUD_WG_PUBLIC_KEY>
Endpoint = 203.0.113.10:51820
AllowedIPs = 10.88.0.0/16
PersistentKeepalive = 25
```

这样手机只有访问内网网段时才走 WireGuard，刷视频、日常上网和代理完全不受影响。

## 2. 云端转发与 NAT

云端 `/etc/wireguard/wg0.conf`（见 `templates/phase2-wireguard/wg0-server.example.conf`）开启 `net.ipv4.ip_forward=1` 并对 `10.88.2.0/24 -> 10.88.0.0/24` 做 `MASQUERADE`，同时在云厂商安全组放行 `UDP 51820`。

## 3. 阶段验收

```bash
./verify/verify-phase2-wg.sh my-cloud
```

打开手机 WireGuard 开关后，`wg show wg0` 应能看到最新的 `latest handshake`，且手机浏览器在 5G 下能直接打开 `http://mymesh.arpa`。
