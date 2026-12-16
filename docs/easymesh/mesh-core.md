# 模块 02 · `mesh-core` EasyTier 跨端加密组网

> **前置依赖：1 台低配云服务器（如 ¥99/年 ECS）** · 模板路径：`packages/mesh-core/`

本模块**完全独立于代理/机场**。如果你只想要把家里的 Mac mini、绿联 NAS、Windows 笔记本和实验室 Linux 主机安全连成一张局域网（`10.88.1.0/24`），直接单用本模块即可。

## 核心能力

- **跨 NAT 自动 P2P 打洞**：云端只做轻量协调与兜底中继，大多数场景下设备间直接 P2P 加密通信（国内跨城实测延迟约 25～30ms、0% 丢包）。
- **家庭局域网子网路由**：在家里一台常开设备（如 Mac mini 或 NAS）上开启 `[[proxy_network]]` 发布 `192.168.31.0/24`，异地出差也能直接访问家里的路由器、打印机、SMB 共享或未装客户端的嵌入式板卡。
- **可选 RustDesk 带外救砖**：同一台云服务器附带 `hbbs/hbbr` 私有中继（`--profile rustdesk`），即使远程调整网络配置失误，也能绕过 Mesh 直接图形化救砖。

## 部署与验收

1. 在云服务器放行 `11010/TCP` 与 `11010/UDP`（如需 RustDesk 再放行 `21115-21119/TCP`、`21116/UDP`）。
2. 在 `.env` 中生成强随机 `ET_NETWORK_SECRET`（`chmod 600`），启动 `packages/mesh-core/docker-compose.example.yml`。
3. 各终端基于 `easytier-client.example.toml` 分配固定私网 IP（`10.88.1.1` / `.2` / `.3`）。
4. 执行验收脚本确认 `cost = p2p` 且互通：

```bash
bash packages/mesh-core/verify.sh my-cloud 10.88.1.10
```
