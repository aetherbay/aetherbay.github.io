# 模块 07 · `control-portal` 系统总控台与可观测性

> **模块化挂载：可单独挂在 `proxy-hub` 或 `mesh-core` 上，或统管完整栈** · 模板路径：`packages/control-portal/`

当系统逐步成型后，经常要在 EasyTier Web、Sub-Store 前端、各类单机监控面板之间来回切换——既占内存（例如 `easytier-web` 单独一个容器就要占 ~43 MiB），原生界面又不好操作。

`control-portal` 提出了一套**三层职责解耦架构**，把「日常入口」「单机运维」「跨节点系统总控」彻底分开：

| 层级 | 职责边界 |
| :--- | :--- |
| **日常入口层（Sun-Panel 等）** | 浏览器新标签页：高频应用书签 + 轻量卡片概览 |
| **单机运维层（各节点 Console）** | 单台机器的终端、进程、磁盘与本地配置 |
| **系统控制面（Control Portal）** | **跨节点全局视图**：服务探活、Mesh 拓扑、订阅与机场管理、安全审计 |


## 一键发给 AI：部署 Aether 风格统一系统总控台（无需手动克隆）

::: tip 可按需挂载到 `proxy-hub` 或 `mesh-core` 上 · 复制发给 AI 定制属于你的总控台
:::

```text
我想参考开源仓库 https://github.com/aetherbay/easymesh 中的 `packages/control-portal` 模块，搭建一套属于我自己的轻量系统总控台，把服务健康探活、组网拓扑、订阅二维码分发与上游机场管理整合进同一个页面。

请你自行克隆或读取该仓库，按以下流程协助我：
1. 阅读仓库的 AI_GUIDE.md 以及 packages/control-portal/ 下的 SKILL.md、README.md、docker-compose.example.yml、portal-config.example.env 与 verify.sh；
2. 先向我了解：我已经部署了哪些模块（proxy-hub / mesh-core / mobile-tunnel / remote-dev）、哪些服务需要纳入健康探活列表、总控台是仅限内网访问还是需要公网访问（若走公网是否配置「主口令 + 邮箱 6 位动态验证码」两步验证与发信服务），以及我想在总控台里定制哪些小组件；
3. 确认设计后帮我生成或定制部署配置（凭据仅存本地 .env），启动服务并用 verify.sh 验收登录拦截、接口健康与各面板数据。
```

## 核心功能模块（按已启用包动态启用）

1. **跨节点服务健康矩阵**：并发 TCP 探活云端、主力工作站与 NAS 的全部服务，展示在线态与响应延迟（ms），以及通配符 TLS 证书剩余有效期。
2. **组网与拓扑中心（替代 `easytier-web`）**：直接读取 `easytier-cli -o json` 与 `wg show all dump`，生成交互式 SVG 拓扑图、P2P/延迟/子网路由表和手机握手活跃态——**可直接下线 `easytier-web` 容器省出 ~43 MiB 内存**。
3. **订阅与机场中心（接管 Sub-Store Web）**：全端公/私网订阅一键复制、**自托管 SVG 二维码**（手机扫码秒导入）、实时拉取测试与 AI 优选梯队检查、上游机场订阅增删改与停用；Sub-Store 仅保留 `/sub/*` 后端引擎。
4. **公网防轰炸 2FA 安全边界**：
   - 登录必须**先校验 PBKDF2 主口令（含单 IP 失败限流）**，通过后才调用邮件接口发送 6 位一次性动态验证码（5 分钟有效、60 秒冷却、每小时次数上限），彻底杜绝公网爬虫刷爆邮件配额；
   - 自动探测当前浏览器是否已接入内网——未入网时仅展示健康态，绝不暴露内网应用入口；
   - 内置活动会话管理（支持一键吊销其他设备）与完整安全审计日志。

## 验收

```bash
bash packages/control-portal/verify.sh https://portal.ecs.example.com
```
