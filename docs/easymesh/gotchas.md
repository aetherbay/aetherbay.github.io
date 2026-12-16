# 按模块分类的实战避坑百科

这些坑均来自真实长期生产环境排查，仓库中的 `AI_GUIDE.md` 已同步内置为 AI 强制约束规则。

## `proxy-hub` 避坑
- **机场拉取为空 / 返回 HTML**：部分机场屏蔽默认 UA，优先尝试 `clash.meta/Sub-Store`，仍失败再切 `mihomo/2.0.0`。
- **策略组名别放 4 字节 Emoji**：部分版本 FlClash / Mihomo 序列化时对生僻 4 字节 Emoji 兼容不佳，用简洁中文或英文最稳。
- **AI 对话流式卡顿 / 断流**：在规则顶部加入 `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT` 禁用 QUIC，强制走 TCP HTTP/2。
- **分享订阅泄漏内网密钥**：给朋友分享纯机场合集时，务必在 Caddy 层使用独立 `SUB_SHARE_TOKEN` 并硬编码限定只允许访问 `/file/share-airports`。

## `mesh-core` & `mobile-tunnel` 避坑
- **别把 SSH 唯一入口绑死在 Mesh 里**：永远保留独立的公网 SSH（或 RustDesk），避免误改配置把自己锁在门外。
- **移动端「绕过局域网 / 私有网络」开关**：FLClash 与 Clash Mi 默认在 TUN 模式下绕过 `10.0.0.0/8` 和 `192.168.0.0/16`，必须关闭该选项手机才能经隧道访问内网。
- **Clash Mi (iOS) DNS 覆写**：如果打开了 App 级 DNS 覆写，订阅里的 `hosts` 与 `use-hosts: true` 会被覆盖掉，导致无公网 DNS 时解析失败。
- **蜂窝网丢弃 UDP**：移动网络偶尔拦截 WireGuard UDP/51820，搭配仅放行内网 CIDR 的 sing-box Shadowsocks TCP 备用链路即可自动无缝切换。

## `private-https` & `control-portal` 避坑
- **反代 WebSocket 终端 403 / 4401**：HTTPS Caddy 反代明文 HTTP 后端且后端做严格 `same_origin` 校验时，必须在 Caddy 中加 `header_up Origin http://{host}`。
- **大陆云服务器未备案域名 SNI 拦截**：哪怕是非标准端口（如 `:19787`），只要公网 HTTPS 请求带未备案域名 SNI 进入大陆 ECS，机房网关就会直接 `TCP RST`；纯内网隧道流量不受影响。
- **公网 2FA 防邮件轰炸**：永远先校验强主口令 + 单 IP 错误限流，再发邮箱动态码，并配 60 秒冷却与每小时发信上限。

## `02 · rustdesk-relay` 相关

- **务必开启 `-k _` 强制密钥校验**：否则公网 `21116/21117` 很快会被扫描器当作免费公共中继蹭光带宽。
- **不要把 RustDesk 塞进 VPN/EasyTier 里**：让它直接走宿主机公网网卡，才能在 VPN/Clash/EasyTier 全挂时承担带外救砖职责。

## `06 · remote-dev`（T3 Code 远程工作站）相关

- **`socat` 严禁监听 `0.0.0.0`**：务必写成 `bind=<EasyTier私网IP>`（例如 `10.88.1.2`），避免在咖啡馆/办公局域网裸奔暴露开发终端。
- **Caddy 必配 `flush_interval -1`**：未禁用响应缓冲会导致 T3 Code 的 SSE / WebSocket 流式输出间歇卡顿或超时断开。
- **移动端请尽量配真 HTTPS（`05 · private-https`）**：iOS Safari 与 Android Chrome 在纯 HTTP 下会禁用剪贴板一键复制和 PWA 全屏模式。
