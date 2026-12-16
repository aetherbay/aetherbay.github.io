# EasyMesh 模块总览与硬件选型矩阵

不同人的设备条件和需求差异很大：有人没有云服务器，只想把几个机场合在一起让 AI 改分流；有人想要不限速的私有远控；有人想用 iPad / 手机随时远程操作家里 Mac 上的 **T3 Code**。

EasyMesh v2 将整套方案彻底解耦为 **7 个独立模块包**（位于 `easymesh/packages/`），你可以像拼乐高一样按需选用。

## 一、7 模块硬件前置与依赖矩阵

| 模块包 | 核心能力 | 公网云服务器（VPS） | 常开主力机 / NAS | 依赖模块 |
| :--- | :--- | :---: | :---: | :--- |
| **[01 · proxy-hub](/easymesh/proxy-hub)** | 多机场聚合、去重、AI 家宽优选、AI 定制 Mihomo 规则 | **不需要**（有 VPS 可额外支持 5G 更新订阅） | 可选（本机 / NAS 跑 Docker 即可） | **零依赖**（独立可用） |
| **[02 · rustdesk-relay](/easymesh/rustdesk-relay)** | 自建 `hbbs/hbbr` 私有远控中继（`-k _` 强密钥鉴权） | **必须**（仅占 ~7 MB 内存） | 仅需被控端开机 | **零依赖**（独立可用） |
| **[03 · mesh-core](/easymesh/mesh-core)** | EasyTier 跨 NAT 自动 P2P 加密组网 + 家庭子网路由 | **必须**（做协调打洞与中继兜底） | 推荐（发布家庭局域网） | **零依赖**（独立可用） |
| **[04 · mobile-tunnel](/easymesh/mobile-tunnel)** | 手机/平板 WireGuard + sing-box TCP 双隧道融入单 VPN | **必须**（与 `mesh-core` 同台 VPS） | 不需要 | `03 mesh-core` |
| **[05 · private-https](/easymesh/private-https)** | Caddy 仅绑私网 IP + `acme.sh` DNS-01 通配符真 HTTPS | 同台 VPS（或内网主机） | 不需要 | `03 mesh-core`（+ 自有域名） |
| **[06 · remote-dev](/easymesh/remote-dev)** | **T3 Code 远程 AI 工作站**（零冲突共享桌面端 + 流式反代） | 仅作组网中转（不跑计算） | **必须**（跑 T3 Code 的 Mac/Linux） | 电脑端：`03`；**手机/平板：`03` + `04`**（强推 `05`） |
| **[07 · control-portal](/easymesh/control-portal)** | 系统总控台（服务探活、拓扑、订阅二维码、机场 CRUD、2FA） | 同台 VPS（纯内网也可跑本机） | 不需要 | `01` 或 `03`（按需显隐面板） |

::: tip 成本边界一目了然
- **¥0 服务器成本**：只要自己有电脑或 NAS，就能直接独立用 **`01 · proxy-hub`**。
- **¥99/年入门云服务器（如 2C2G）**：足以同时托管 **`02`～`07`** 全部云端组件（实测整套总内存占用不到 200 MB）。
:::

## 二、电脑端 vs 移动端核心差异

| 维度 | 电脑端（Mac / Windows / Linux） | 移动端（iPhone / iPad / Android） |
| :--- | :--- | :--- |
| **内网互联方式** | 原生跑 **EasyTier** 虚拟网卡，与 Clash/Mihomo **天然共存**、P2P 直连 | iOS / Android **仅允许 1 个活跃 VPN 槽位**，无法同时开 EasyTier App 和 Clash → 必须用 **`04 · mobile-tunnel`** 把 WireGuard 嵌进 Clash 订阅 |
| **远程 T3 Code** | 有 `03 · mesh-core` 即可直接浏览器访问 | 必须额外装 **`04 · mobile-tunnel`**；强烈建议配 **`05 · private-https`**，否则移动端 HTTP 下会禁用剪贴板复制与 PWA |
| **RustDesk 角色** | 既可做被控主机，也可做主控端 | 主作应急主控端，**不依赖任何 VPN/代理状态**，网络崩了也能救砖 |
| **Clash 客户端避坑** | TUN 排除内网段交给本机 EasyTier | **不要排除**内网段；iOS **Clash Mi** 关“DNS 覆写”，Android **FLClash** 关“绕过私有网络” |

## 三、交给 AI 的一句话启动词

把 [aetherbay/easymesh](https://github.com/aetherbay/easymesh) 交给 Claude Code、Codex、Gemini CLI 或 Cursor：

```text
请先阅读仓库根目录的 SKILL.md。先问我现有硬件（有无公网 VPS、常开电脑）和使用的设备类型（电脑/手机），帮我匹配对应配方后只加载选中模块包的 SKILL.md 逐步部署与验证。
```

下一步：查看 **[6 套一键配方与模块联动](/easymesh/presets)**，或直接点击左侧菜单进入你需要的独立模块。
