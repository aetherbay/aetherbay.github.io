# 从一台电脑开始

准备 Git 和 Python 3.9 或更新版本。以下命令在仓库根目录运行，Windows 可将 python3 换成 py。规划器只读清单，指定 --home 时额外创建一个静态页面。它不会安装服务、改变防火墙或探测你的公网。

## 单机导航 {#solo}

```sh
git clone https://github.com/aetherbay/easymesh.git
cd easymesh
python3 plan.py examples/solo.json --home home.html
```

双击 home.html，在浏览器中设为主页。页面本身不请求外部资源，点击外部链接仍需联网。复制 examples/solo.json 到 private/site.json（先创建 private 目录），修改 links 中的名称与地址。只保留 home 也能运行。再次生成请换一个输出文件名，规划器会拒绝覆盖旧文件。

只想合并代理配置时，可跳过导航，按[本机聚合流程](./proxy-hub)导出文件。先在一个客户端验证，再考虑自动分发。

## 家庭局域网 {#lan}

```sh
python3 plan.py examples/lan.json
```

1. 在路由器为常开主机固定 DHCP 租约。用真实地址替换示例中的 192.168.50.20。
2. 先选一个普通应用，在主机上确认服务端口。仅监听回环时其他设备无法直接连接，可通过限定局域网接口的反向代理提供入口。
3. 如需共享导航，创建空目录，确保目录内只有允许共享的静态文件。下面仅用于可信局域网临时测试，先限制防火墙来源。

```sh
mkdir private-preview
python3 plan.py examples/lan.json --home private-preview/index.html
python3 -m http.server 8088 --bind 192.168.50.20 --directory private-preview
```

在同一 Wi-Fi 的手机打开 http://192.168.50.20:8088/ ，再检查每个应用。手机上的 localhost 指向手机自己。按 Ctrl+C 结束预览。长期运行可改用系统服务和 [Caddy](./private-https)，不要托管仓库根目录、令牌或配置备份。

## 无公网入口的异地访问 {#overlay}

```sh
python3 plan.py examples/overlay.json
```

在主机和客户端加入同一个受控的第三方私网，例如 Tailscale。先限制成员与设备访问权限，再用主机的虚拟地址测试一个服务。将局域网导航中的地址换成客户端能到达的私网地址，必要时调整监听接口。只需连接主机时无需发布整个家庭子网。

手机切到蜂窝网络，分别验证接入和退出私网时的访问结果。通过中继时带宽可能受限。若代理客户端已占用手机 VPN 槽位，先分别测试，不能假定两个 VPN 同时工作。这个示例只记录接入选择，账户授权和客户端安装需单独完成。

## 家庭公网 {#public-home}

```sh
python3 plan.py examples/public-home.json
```

先从外部网络确认真实可达性。路由器有 WAN 地址并不保证允许入站。IPv4 要检查上级 NAT 和端口映射，IPv6 要确认客户端具备 IPv6 路由和防火墙允许指定流量。动态地址还需更新 DNS。只具备 HTTPS 入口不能证明 UDP 隧道可达。

先部署[组网入口](./mesh-core)，验证后按需增加[移动端](./mobile-tunnel)或[桌面中继](./rustdesk-relay)。示例列出可选服务，删除用不到的项。仅自用时优先删除 public-pull，通过私网更新。公网下载需单独配置 HTTPS、可撤销的设备凭据和日志脱敏。管理 API 保持私有。

## 云端与家庭混合 {#hybrid}

```sh
python3 plan.py examples/hybrid.json
```

将需要持续可达的网关和订阅放在 edge，工作区与数据留在 homebox。若希望家庭宽带断线时主页仍可打开，将首页和静态资源也放在 edge。云端到家庭应用的连接需要单独建立并限制权限。先用测试域名验证，再迁移正式入口。

[下一步：迁移、故障演练与回滚](./operations)
