# 6 套一键配方与模块联动指南

根据你的**硬件条件**与**使用设备**，直接对号入座选择以下 6 套配方之一，或在 `topology.yaml` 的 `enabled_packages` 中自由勾选。


## 一键发给 AI：按配方启动（无需手动克隆）

::: tip 把 `[配方编号]` 改成你要的配方（例如 配方 1 或 配方 4），直接发给 AI 即可
:::

```text
我想按开源方案 https://github.com/aetherbay/easymesh 的【配方 X】来搭建（也可以结合我补充的想法微调）。

请你自行克隆或在线读取该仓库，不需要我手动准备文件：
1. 先阅读仓库根目录的 SKILL.md、presets/README.md、presets/mesh-proxy-bridge.md（如涉及组网+代理联动）和 AI_GUIDE.md；
2. 仅加载该配方涉及的 packages/<模块>/SKILL.md；
3. 先向我确认我的硬件条件（公网 VPS / 常开主机 / 域名）、终端类型（Mac/Win/Linux/iOS/Android）以及我自己的定制需求，生成脱敏的 topology.yaml 与方案清单给我确认；
4. 确认后分步部署，并在每个模块完成后运行 verify.sh 验证通过。
```

## 配方总览

| 配方 | 启用模块包 | 适合人群 | 硬件要求 |
| :--- | :--- | :--- | :--- |
| **配方 1 · 零 VPS 纯代理** | `01 proxy-hub` | 只想聚合多机场、AI 专线防降智、让 AI 帮改分流规则 | **无需 VPS**，任意 Mac / PC / NAS |
| **配方 2 · 极简私有远控** | `02 rustdesk-relay` | 想要独享不限速、强密钥鉴权的私人 RustDesk 中继 | 1 台极低配 VPS（~7 MB 内存） |
| **配方 3 · 纯私有内网** | `03 mesh-core` + `05 private-https`（手机加 `04`） | 跨网安全连回家里 NAS / 自托管 Web，完全不碰代理 | 1 台入门 VPS + 家庭设备 |
| **配方 4 · 远程 AI 编程（T3 Code）** | `03` + `06 remote-dev` + `05`（手机/平板加 `04`，可选 `02` 救砖） | 随时随地用轻薄本、iPad、手机远程驱动家里 Mac 上的 T3 Code | 1 台入门 VPS + **1 台常开主力机** |
| **配方 5 · 全端无感网络** | `01` + `03` + `04` + `05` | 一套订阅搞定全端代理分流 + 内网无缝穿透 | 1 台入门 VPS + 多端设备 |
| **配方 6 · Aether 完整设施** | `01`～`07` 全套 | 含统一总控台、2FA 登录、远程开发、代理聚合与带外救砖 | 1 台入门 VPS + 主力机 + 可选域名 |

## 核心胶水层：`mesh` 与 `proxy-hub` 如何解耦联动？

当你同时启用 **`01 · proxy-hub`** 和 **`03/04 · mesh`**（配方 4 / 5 / 6）时，两个包并不互相侵入代码，只需按仓库 `presets/mesh-proxy-bridge.md` 在 `proxy-hub` 的脚本层完成 **4 处轻量注入**：

1. **仅向移动端注入隧道节点**：只在 `mobile` 平台配置里注入专属 `Aether-Mesh-WG`（WireGuard）和 `Aether-Mesh-TCP`（sing-box），组成 `Intranet-Mesh` 故障转移组（探活 `http://10.88.1.10/healthz`）。
2. **写入本地 `hosts`**：将 `+.mac.<domain>` / `+.ecs.<domain>` 映射到 `10.88.1.10` 并开启 `dns.use-hosts: true`——即便域名暂停公网 DNS 解析也能照常内网访问。
3. **规则置顶防回环**：公网中继 IP / 隧道入口域名最顶部走 `DIRECT`；内网域名与 `10.88.1.0/24`、`192.168.31.0/24` 桌面走 `DIRECT`（交给原生 EasyTier）、手机走 `Intranet-Mesh`。
4. **严格区分端侧 TUN 行为**：桌面端排除内网段交给 EasyTier；移动端**保留内网段在 TUN 内**交给 Mihomo 统一路由。
