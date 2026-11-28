# pippen · 个人主页 (`spriseee.ggff.net`)

采用极简 Apple / Bento 卡片风格，纯静态 HTML + CSS + JS 实现，支持**自动跟随系统深浅色模式**（也可手动切换），所有文案与链接集中在 `config.js` 中，方便随时更新。

## 快速修改内容

直接编辑 [config.js](./config.js) 即可修改：
- 个人昵称、头像、简介、坐标
- 社交账号链接与邮箱
- 技能标签与兴趣爱好
- 常用网站收藏
- 作品项目与学习记录

## GitHub Pages 部署 + L53 域名绑定

1. 在 GitHub (`SPrise810`) 新建公开仓库 `SPrise810.github.io`（或任意仓库名，推荐 `SPrise810.github.io`）。
2. 将本项目文件推送到该仓库的 `main` 分支（仓库内已包含 `CNAME` 文件，内容为 `spriseee.ggff.net`）。
3. 打开仓库 **Settings → Pages**，Source 选择 **Deploy from a branch** → `main` / `/ (root)`，点击 Save。
4. 登录 L53 域名后台（`https://customer.l53.net/order/service/manage/147307`），在 DNS 解析中添加以下记录（二选一，推荐方式 A）：
   - **方式 A（4 条 A 记录，最稳妥，支持根域名）**：
     - 类型 `A`，主机记录 `@`（或留空），记录值依次填：
       - `185.199.108.153`
       - `185.199.109.153`
       - `185.199.110.153`
       - `185.199.111.153`
   - **方式 B（如果 L53 支持 CNAME 记录）**：
     - 类型 `CNAME`，主机记录 `@`（或留空），记录值填 `sprise810.github.io`
5. 等待 DNS 生效（通常几分钟到十几分钟），回到 GitHub Pages 设置页确认 Custom domain 显示 `spriseee.ggff.net`，勾选 **Enforce HTTPS** 即可！
