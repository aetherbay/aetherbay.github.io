# EasyMesh 架构总览

**EasyMesh** 是一套面向「人 + AI 助手」协作落地的开源私有网络与代理融合蓝图，对应仓库：**[github.com/aetherbay/easymesh](https://github.com/aetherbay/easymesh)**。

## 核心能力

- **全端无感内网互联**：Mac / Windows / NAS 通过 EasyTier 互联，手机通过 WireGuard 轻量接入，随时随地用 `*.mymesh.arpa` 访问所有内网服务，公网零暴露。
- **多机场统一治理**：云端 Sub-Store 聚合订阅，双 Token 隔离（私有全量拉取 vs 可分享纯机场链接）。
- **内外网融合分流**：一套 Mihomo 模板通吃多端，自动区分内网域名、国内直连、日常代理与 AI 专线。
- **AI-Native 施工体验**：提供 `topology.example.yaml`、`AI_GUIDE.md`、`SKILL.md` 与分阶段 `verify/` 校验脚本。

## 流量架构图

```mermaid
flowchart LR
    subgraph Devices["终端设备 (Mihomo / FlClash / Shadowrocket)"]
        Mac["Mac / Win<br/>EasyTier 10.88.0.x"]
        Phone["iPhone / Android<br/>WireGuard 10.88.2.x"]
    end

    subgraph Cloud["云端中转机 (VPS / ECS)"]
        WG["WireGuard 网关<br/>10.88.2.1"]
        ET["EasyTier 节点<br/>10.88.0.1"]
        DNS["CoreDNS<br/>*.mymesh.arpa -> 10.88.0.1"]
        Caddy["Caddy 反向代理<br/>仅监听内网接口"]
        SS["Sub-Store<br/>订阅聚合引擎"]
    end

    subgraph Home["家庭 / 实验室服务"]
        NAS["NAS / 自建应用<br/>10.88.0.10"]
    end

    subgraph Internet["公网出口"]
        Direct["国内直连"]
        Airports["机场策略组<br/>Daily / AI-Route"]
    end

    Mac -- "EasyTier Mesh" --> ET
    Phone -- "WireGuard UDP" --> WG --> ET
    ET <--> DNS
    ET <--> Caddy
    Caddy --> SS
    Caddy -- "经由 Mesh" --> NAS
    Devices -- "内网 *.mymesh.arpa" --> Caddy
    Devices -- "拉取统一配置" --> SS
    Devices -- "国内流量" --> Direct
    Devices -- "出海 / AI 流量" --> Airports
```

## 如何在 AI 帮助下快速搭建？

1. 克隆仓库：`git clone https://github.com/aetherbay/easymesh.git`
2. 直接对你的 AI 助手（Claude Code / Codex / Cursor / Antigravity）说：

```text
请先阅读这个仓库里的 AI_GUIDE.md 和 topology.example.yaml。
先向我收集我的云服务器、设备列表、内网服务和机场信息，生成本地忽略的 topology.yaml 和 .env，
然后按 Phase 1 -> Phase 3 逐阶段帮我部署，并在每个阶段运行 verify/ 下的脚本验收通过后再继续。
```

## 四阶段路线图

1. **[Phase 1 · EasyTier 组网与内网域名](/easymesh/phase-1-mesh)** — 电脑/NAS 互联 + CoreDNS + Caddy
2. **[Phase 2 · 手机端 WireGuard 无缝接入](/easymesh/phase-2-wireguard)** — 手机分流隧道桥接进内网
3. **[Phase 3 · Sub-Store 聚合与 Mihomo 分流](/easymesh/phase-3-proxy)** — 多机场治理与全端统一分流
4. **[Phase 4 · 导航门户与可观测性](/easymesh/phase-4-portal)** — 统一仪表盘、余量监控与内网快传
