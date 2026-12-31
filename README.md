# 个人主页

用 Vue 3 和 TypeScript 编写的单页个人档案卡, 由 Bun 运行 Vite 构建.

## 本地开发

安装 Bun 后, 在仓库根目录执行以下命令. 本项目使用 Bun 1.5.0 验证.

```sh
bun install --frozen-lockfile
bun run dev
```

打开终端打印的本地地址, 访问根路径 `/`.

## 构建与预览

安装依赖后, 运行类型检查并预览生产构建.

```sh
bun run typecheck
bun run build
bun run preview
```

预览服务从 `dist/` 提供静态文件. 打开终端打印的预览地址, 检查根路径的头像, 文字和两个联系链接.

在 Cloudflare Pages 中, 使用仓库根目录作为项目根目录, 构建命令填写 `bun run build`, 输出目录填写 `dist`.

## 更新资料

- 在 [src/profile.ts](src/profile.ts) 中编辑问候语, 名字, 简介, 分区标题, 爱好和联系方式. 爱好按数组顺序显示. 邮箱链接保留 `mailto:` 前缀.
- 头像是 [yjydist 的 GitHub 头像](https://github.com/yjydist.png) 的本地副本. 更新时手动下载正方形 PNG, 覆盖 [src/assets/avatar.png](src/assets/avatar.png).

修改后重新构建并发布 `dist/`. 开发, 构建和访问页面时都不会从 GitHub 同步资料或头像.
