# 我是如何用 EasyTier + WireGuard + Sub-Store 打造全端无感网络的

当你的设备越来越多——一台主力 Mac、一台 Windows、家里的 NAS、一台云服务器，外加手里的 iPhone 和 Android——很快就会遇到两个经典痛点：

1. **内网服务不好连**：NAS、自建工具、开发面板分散在不同机器上，出门在外想访问要么公网裸奔不安全，要么记一堆 IP 和端口，手机切 5G 更是经常连不上。
2. **多设备代理配置难维护**：买了好几家机场，有的适合日常低延迟、有的适合 GPT / Gemini / Claude 专线；每次加机场或改分流规则，Mac、Windows、iPhone、Android 全都要手动改一遍，还得操心内网域名不要被代理劫持。

**EasyMesh** 就是为了把这两个问题**一次性统一解决**而生的架构。

## 为什么是这套组合？

```mermaid
flowchart LR
    Mac["Mac / Windows<br/>EasyTier"] --> Relay["云中转机<br/>EasyTier + WireGuard + CoreDNS + Caddy + Sub-Store"]
    Phone["iPhone / Android<br/>WireGuard (分流)"] --> Relay
    Relay --> NAS["家庭 NAS / 自托管应用"]
    Mac --> Proxy["Mihomo 统一分流<br/>内网直连 / 国内直连 / 日常 & AI 专线"]
    Phone --> Proxy
```

- **EasyTier 管电脑与 NAS**：Rust 编写、P2P 优先、中转兜底，不依赖第三方 SaaS 账号限制。
- **WireGuard 管手机**：手机端最省电、最稳定的原生内核级隧道，通过云端网关桥接进 EasyTier 网段，且**只走 `10.88.0.0/16` 内网流量（Split-Tunnel）**，不干扰手机日常代理。
- **CoreDNS + Caddy 管内网域名**：所有自建应用统一使用 `服务.主机.mymesh.arpa` 访问，公网零暴露。
- **Sub-Store + Mihomo 管多机场与分流**：云端一份 Sub-Store 聚合多家机场，所有终端拉同一套 Mihomo 模板，**内网域名自动直连 Mesh，日常与 AI 流量自动走各自策略组**。

## 为什么把它做成「给 AI 看的蓝图」？

传统教程最大的问题是：每个人的设备数量、操作系统、云服务器和机场都不一样，照抄配置总会在某个细节卡住。

所以我们把整套经验抽象成了公开仓库 **[aetherbay/easymesh](https://github.com/aetherbay/easymesh)**：
- 一份声明式的 `topology.example.yaml`；
- 拆成 **Phase 1 → Phase 4** 四个可独立验收的阶段；
- 把我们踩过的真实深坑（比如移动端 `fake-ip-filter`、Sub-Store UA 兼容、Mihomo Emoji 组名 400、Caddy 反代 403）写进 `AI_GUIDE.md` 与 `SKILL.md`。

你不需要逐行手抄配置——把仓库交给你的 AI 编码助手，回答它几个关于你设备的问题，它就能一步步帮你搭好并自动验收。

👉 立即查看完整施工文档：**[EasyMesh 蓝图文档](/easymesh/)**
