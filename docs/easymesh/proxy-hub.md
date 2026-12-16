# 模块 01 · `proxy-hub` 多机场聚合与 AI 分流引擎

> **前置依赖：无（100% 独立可用）** · 模板路径：`packages/proxy-hub/`

哪怕你**没有云服务器、不需要内网穿透、不打算搭 Homelab**，也可以 5 分钟单独启用本模块，解决多机场难维护、AI 地区锁、分流规则手写繁琐三大痛点。

## 它能帮你做什么？

1. **多订阅自动合并与清洗**：拉取多个机场链接，自动给节点加 `[机场名]` 前缀、处理重名、剔除 `剩余流量 / 到期时间 / 官网` 等伪节点。
2. **AI 专线三级节点梯队**：自动过滤香港/澳门/大陆等触发 ChatGPT / Gemini / Claude 锁区的节点，将住宅/家宽/原生 ISP 节点优先排入 `AI-Auto` 测速组。
3. **防流式卡顿（QUIC 拦截）**：内置 `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`，强制浏览器走稳定 TCP HTTP/2，彻底消除 AI Studio / Gemini 长对话断流。
4. **随时让 AI 用自然语言改规则**：规则集中管理在 `seed.example.py` 的 Script Operator 中——直接告诉 AI *“把 Steam 下载走直连、把 Cursor 和 Anthropic 锁到日本家宽、加一个给朋友的纯机场分享链接”*，AI 改完重新下发即可，全端更新一次订阅立即生效。
5. **双 Token 分享隔离（可选）**：个人订阅链接与分享给朋友的 `share-airports` 走两套完全独立的 Token，分享出去的链接绝不会包含任何私有规则。

## 5 分钟独立部署

```bash
cd packages/proxy-hub
cp .env.example .env            # 仅在本地填入你的真实订阅 URL（已加入 .gitignore）
docker compose -f docker-compose.example.yml up -d
python3 seed.example.py         # 自动建档并生成 desktop / mobile / share-airports 配置
bash verify.sh                  # 拉取生成的配置并执行 mihomo -t 语法验收
```

> 不想跑 Sub-Store 容器？也可以直接取 `packages/proxy-hub/mihomo-standalone.example.yaml` 让 AI 帮你改写为单文件 Mihomo 配置。

## 未来想接入内网组网？
保持 `proxy-hub` 原样不动，后续只需按 [组合配方与联动指南](/easymesh/presets) 里的 4 个注入点接入 `mesh-core` / `mobile-tunnel` 即可平滑升级。
