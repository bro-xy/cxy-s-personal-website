# 向野而生 · 陈熙雅的个人网站

[切换到简约版](https://github.com/bro-xy/cxy-s-personal-website/tree/minimal) · [手机首页截图](docs/screenshots/home-390.jpg) · [系统说明](docs/SYSTEM.md) · [更新记录](docs/REQUIREMENTS-CHANGELOG.md)

沿着一条山路，走过我的学习、工作和周末。首页从雪山前的徒步者开始，向下滚动可以走过六站，翻看生活照片，再从作品地图进入感兴趣的页面。也可以直接使用顶部导航。

![向野而生首页，背包徒步者走在山间小径上](docs/screenshots/home-1440.jpg)

## 七个页面

| 页面 | 可以看到什么 |
| --- | --- |
| 首页 `/` | 山景封面、滚动山行、生活相册、作品地图 |
| 关于我 `/about` | 教育背景、实习经历、荣誉与技能 |
| 测试项目 `/testing` | IMS 销量复算、经销商平台审批和权限验证 |
| AI 项目 `/ai` | 「煎职」试选班次、测试工作台、研学护照、AI 诗人对话 |
| 作品集 `/projects` | 获奖微课与动画、古诗词小程序和公众号 |
| 兼职与副业 `/activities` | 按年份和类别查看督导现场，了解编程教学、家教和相框小店 |
| 联系我 `/contact` | 电子名片、项目管理与软件测试两份简历 |

## 在「煎职」里试选一天

在 AI 项目页勾选班次，可以看到选择变化。演示使用模拟数据，选班不会提交报名。项目原型和研学护照的网页预览均标明了开发阶段。

![AI 项目页的山谷封面和煎职原型](docs/screenshots/ai-1440.jpg)

## 视觉和交互

山景封面为横屏和竖屏分别构图。点击右下角的暂停按钮可以停下动画。山行路线支持选站，返回首页后可以继续浏览。墨蓝、暖纸白与日光黄的实际用法见[视觉参考](docs/STYLE.html)。

本分支独立维护。截图来自本地构建，桌面为 1440 × 900，手机为 390 × 844。[官网](http://nshmpp.cn/)目前使用简约版。

## 在本机查看

两个版本可以同时运行。安装 Node.js 20.9 或以上版本，在本分支的项目根目录执行以下命令。

```bash
npm ci
npm run dev -- --port 3001
```

打开 [localhost:3001](http://localhost:3001/)。修改前用 `git branch --show-current` 确认当前分支是 `visual`。

项目使用 Next.js 16、React、TypeScript 和 Tailwind CSS。用 `npm run lint` 检查代码，`npm run build` 生成生产版本。发布前把 `NEXT_PUBLIC_SITE_URL` 设为实际域名。使用 standalone 部署时，将 `public` 和 `.next/static` 复制到 `.next/standalone` 下的相应相对位置，再运行 `node .next/standalone/server.js`。详见[部署说明](DEPLOY.md)。

路线数据在 [trail.ts](src/content/trail.ts)，山行动画在 [public/trail](public/trail)，内页交互在 [public/journal](public/journal)。历史离线预览已归档，运行本分支不依赖它。
