# 陈熙雅的个人网站 · 简约版

[官网](http://nshmpp.cn/) · [切换到「向野而生」](https://github.com/bro-xy/cxy-s-personal-website/tree/visual) · [手机首页截图](docs/screenshots/home-390.jpg)

周中我做软件测试，周末在活动现场带队。这个版本把经历分成五页，方便想了解我的人从首页直接找到项目、现场照片和简历。

![简约版首页，左侧是自我介绍，右侧是证件照](docs/screenshots/home-1440.jpg)

## 从哪里开始看

| 页面 | 内容 | 维护入口 |
| --- | --- | --- |
| 首页 `/` | 自我介绍、快速入口、小程序与生活照 | [站点信息](src/content/site.ts) |
| 关于我 `/about` | 个人介绍、成长经历、荣誉、技能 | [个人资料](src/content/about.ts) |
| 项目与作品 `/projects` | 两个企业系统、古诗词小程序、五个公众号、AI 项目和竞赛作品 | [项目资料](src/content/projects.ts) |
| 兼职活动 `/activities` | 16 项督导经历、SPIKE 编程课、家教与采购实践 | [活动资料](src/content/activities.ts) |
| 联系我 `/contact` | 联系渠道、电子名片、简历下载 | [联系页面](src/app/contact/page.tsx) |

## 从现场问题到项目原型

兼职群里一条消息招好几天，只有一天有空怎么报？「煎职」把通告拆成可选择的班次。测试工作台用采购审批演示如何检查需求边界。《星际寻梦》展示上海天文馆互动研学护照的开发预览。页面中的界面图可以点开看大图。

![煎职、AI 辅助测试工作台和研学护照的界面与项目介绍](docs/screenshots/ai-1440.jpg)

## 两部获奖作品

和两位队友一起完成的[水墨微课《茅屋为秋风所破歌》](https://www.bilibili.com/video/BV1xS1izyEyQ/)和[三维动画《赵州匠魂》](https://www.bilibili.com/video/BV1g61izDE8Y/)都获得了 2026 年中国大学生计算机设计大赛全国三等奖，微课另获上海市一等奖。

![两部竞赛作品的封面、获奖记录和观看入口](docs/screenshots/awards-1440.jpg)

## 版本记录

2026 年 12 月 30 日，以服务器下载版为基础补充内容。保留「关于我」原有的照片、四段介绍、自我评价与重点字重。两个企业项目分别补充 300+ 和 500+ 条测试用例的工作经历。活动从 8 项补到 16 项，跨月项目只计一次。手机首页将生活相册的横向溢出限制在相册内。

截图来自本地构建，桌面为 1440 × 900，手机为 390 × 844。官网仍运行此前发布的简约版。

## 在本机查看

两个版本可以同时运行。安装 Node.js 20.9 或以上版本，在本分支的项目根目录执行以下命令。

```bash
npm ci
npm run dev -- --port 3000
```

打开 [localhost:3000](http://localhost:3000/)。修改前用 `git branch --show-current` 确认当前分支是 `minimal`。

项目使用 Next.js 16、React、TypeScript 和 Tailwind CSS。用 `npm run lint` 检查代码，`npm run build` 生成生产版本。发布前把 `NEXT_PUBLIC_SITE_URL` 设为实际域名。使用 standalone 部署时，将 `public` 和 `.next/static` 复制到 `.next/standalone` 下的相应相对位置，再运行 `node .next/standalone/server.js`。详见[部署说明](DEPLOY.md)。

简约版沿用 Sora、Noto Sans SC 和 Geist Mono。首次构建需要能访问 Google Fonts。更新个人介绍时，用 `intro` 中的 `bold` 和 `large` 标记强调内容。新增活动时，在 `public/images/activities/<slug>/` 按顺序放入照片，并填写对应的文件格式和张数。
