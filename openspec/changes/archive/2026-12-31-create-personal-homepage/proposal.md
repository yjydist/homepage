# Proposal

## Why

给自己留一个可以随意介绍兴趣和日常的小角落, 即使很久不更新也能让访客认识自己. 目前仓库里还没有可发布的主页, 一张静态个人档案卡就能满足这个需求.

## What Changes

- 在根路径提供单页个人介绍, 用英文标题搭配中文简介, 展示头像和四个爱好: 折腾 Linux, 发呆, 吃饭, 睡觉. 所有可见文案使用半角标点.
- 采用 Playful Neubrutalism 风格, 用醒目的名字, 纯色色块, 粗黑边框和硬阴影组织内容. 桌面端居中展示, 手机上单列阅读.
- 只提供 GitHub 和 Email 两个交互入口, 保留链接的键盘和指针反馈. 头像和爱好仅供展示.
- 将个人资料及 GitHub 头像副本随站点发布, 访客无需访问任何外部数据源就能看到完整主页.

## Capabilities

### New Capabilities

- `personal-homepage`: 访客可以在不同屏幕上浏览静态个人资料, 了解兴趣, 访问 GitHub 或发起邮件联系.

### Modified Capabilities

## Impact

新增 Vue 3 + TypeScript 前端, 使用原生 CSS, 由 Bun 管理依赖并运行 Vite. 构建产物供 Cloudflare Pages 静态托管. 无现有接口或数据需要迁移, 无需后端服务. 公开页面会包含用户提供的 GitHub 账号及邮箱地址.
