# Phase 3 · Sub-Store 聚合与 Mihomo 分流

本阶段将多家机场的订阅集中到云端 **Sub-Store** 管理，并生成一套全平台通用的 **Mihomo (Clash Meta)** 配置，让内网访问、国内直连、日常代理和 AI 专线彻底融为一体。

## 1. Sub-Store 部署与双 Token 隔离

- **管理后台仅内网可见**：Sub-Store 容器监听 `0.0.0.0:3001`，宿主机只映射到 `127.0.0.1:13001`，由 Caddy 反代到 `http://sub.ecs.mymesh.arpa`。
- **双 Token 隔离（可选）**：如果你希望手机在外网也能拉取订阅，或者想把纯机场集合分享给朋友，可以在独立只读端口上做双 Token 隔离：
  - `SUB_PULL_TOKEN`：个人专用，拉取含内网 DNS / 分流的完整配置；
  - `SUB_SHARE_TOKEN`：仅限拉取纯机场节点集合，**严格拦截任何内网域名与私人路由**。

## 2. Mihomo 统一分流规则核心

完整模板见 `templates/phase3-proxy/mihomo-unified.example.yaml`，核心三段逻辑：

1. **内网优先直连**：`DOMAIN-SUFFIX,mymesh.arpa,DIRECT` 与 `IP-CIDR,10.88.0.0/16,DIRECT,no-resolve`，同时通过 `nameserver-policy` 将 `+.mymesh.arpa` 指向 `10.88.0.1:53`。
2. **AI 专线独立策略组**：将 OpenAI / Anthropic / Gemini (`googleapis.com`、`clients6.google.com`) 等域名单独路由至 `AI-Route` 策略组（优选纯净家宽或 AI 专线节点）。
3. **国内直连与日常兜底**：`GEOIP,CN,DIRECT` + `MATCH,Daily`。

## 3. 阶段验收

```bash
./verify/verify-phase3-proxy.sh ./templates/phase3-proxy/mihomo-unified.example.yaml
```

每次更新 Mihomo 配置前，务必先用 `mihomo -t -f <config>` 校验语法，避免热重载失败导致断网。
