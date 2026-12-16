# 模块 03 · `mesh-core` EasyTier 跨端加密组网

> **前置依赖：1 台低配云服务器（如 ¥99/年 ECS）** · 模板路径：`packages/mesh-core/`

本模块**完全独立于代理/机场**。如果你只想要把家里的 Mac mini、绿联 NAS、Windows 笔记本和实验室 Linux 主机安全连成一张局域网（`10.88.1.0/24`），直接单用本模块即可。


## 一键发给 AI：搭建 EasyTier 跨端加密组网（无需手动克隆）

::: tip 复制发给 AI，由它先摸清你的设备拓扑再分步部署
:::

```text
我想使用开源仓库 https://github.com/aetherbay/easymesh 中的 `packages/mesh-core` 模块，用 EasyTier 把我的多台电脑/NAS 连成加密私有内网（暂不需要安装代理聚合模块，除非我另外要求）。

请你自行克隆或读取该仓库，按以下流程协助我：
1. 阅读仓库的 SKILL.md、AI_GUIDE.md 以及 packages/mesh-core/ 下的 SKILL.md、README.md、docker-compose.example.yml、easytier-client.example.toml 和 verify.sh；
2. 先向我了解：我的公网中继云服务器信息、有哪些电脑/NAS 需要加入组网（各自是什么系统）、是否需要发布家里局域网子网（如 192.168.x.0/24）以及有没有自定义网段/设备名想法；
3. 给我看一眼 IP 规划表，我确认后帮我生成强随机网络密钥存入 .env，依次完成云端中继与各设备接入，并用 verify.sh 校验 P2P 直连延迟与互通性。
```

## 核心能力

- **跨 NAT 自动 P2P 打洞**：云端只做轻量协调与兜底中继，大多数场景下设备间直接 P2P 加密通信（国内跨城实测延迟约 25～30ms、0% 丢包）。
- **家庭局域网子网路由**：在家里一台常开设备（如 Mac mini 或 NAS）上开启 `[[proxy_network]]` 发布 `192.168.31.0/24`，异地出差也能直接访问家里的路由器、打印机、SMB 共享或未装客户端的嵌入式板卡。
- **独立带外救砖配合**：推荐搭配独立模块 **[02 · rustdesk-relay](/easymesh/rustdesk-relay)** 跑在同一台云服务器上，即使调整 Mesh 失误也能绕过 VPN 直接图形化救砖。

## 部署与验收

1. 在云服务器放行 `11010/TCP` 与 `11010/UDP`。
2. 在 `.env` 中生成强随机 `ET_NETWORK_SECRET`（`chmod 600`），启动 `packages/mesh-core/docker-compose.example.yml`。
3. 各终端基于 `easytier-client.example.toml` 分配固定私网 IP（`10.88.1.1` / `.2` / `.3`）。
4. 执行验收脚本确认 `cost = p2p` 且互通：

```bash
bash packages/mesh-core/verify.sh my-cloud 10.88.1.10
```
