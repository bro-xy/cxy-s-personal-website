# 陈熙雅的个人网站

[访问官网](http://nshmpp.cn/) · [简约版源码](https://github.com/bro-xy/cxy-s-personal-website/tree/minimal) · [向野而生源码](https://github.com/bro-xy/cxy-s-personal-website/tree/visual)

我在上海读软件工程。周中做软件测试，周末在活动现场带队，也教孩子们搭积木、写程序。最近在做一款兼职排班工具「煎职」，灵感来自群里一条要招好几天人的通告。

## 选一个版本看看

| [简约版 · minimal](https://github.com/bro-xy/cxy-s-personal-website/tree/minimal) | [向野而生 · visual](https://github.com/bro-xy/cxy-s-personal-website/tree/visual) |
| --- | --- |
| [![简约版首页，黑白网格与个人肖像](https://raw.githubusercontent.com/bro-xy/cxy-s-personal-website/minimal/docs/screenshots/home-1440.jpg)](https://github.com/bro-xy/cxy-s-personal-website/tree/minimal) | [![向野而生首页，山径、雪峰与徒步者](https://raw.githubusercontent.com/bro-xy/cxy-s-personal-website/visual/docs/screenshots/home-1440.jpg)](https://github.com/bro-xy/cxy-s-personal-website/tree/visual) |
| 从五个页面快速了解经历、项目、活动和联系方式。 | 沿着六站山路浏览生活相册和作品地图，也可以直达测试与 AI 项目。 |
| [手机首页](https://github.com/bro-xy/cxy-s-personal-website/blob/minimal/docs/screenshots/home-390.jpg) · [AI 项目](https://github.com/bro-xy/cxy-s-personal-website/blob/minimal/docs/screenshots/ai-1440.jpg) · [竞赛作品](https://github.com/bro-xy/cxy-s-personal-website/blob/minimal/docs/screenshots/awards-1440.jpg) | [手机首页](https://github.com/bro-xy/cxy-s-personal-website/blob/visual/docs/screenshots/home-390.jpg) · [AI 学习手记](https://github.com/bro-xy/cxy-s-personal-website/blob/visual/docs/screenshots/ai-1440.jpg) · [设计与交互说明](https://github.com/bro-xy/cxy-s-personal-website/blob/visual/docs/SYSTEM.md) |

## 从一段经历开始

- **软件测试**　从原始数据复算 IMS 报表的销量，到核对经销商平台的订单、返利和应收款。两个项目合计设计了 800+ 条测试用例。
- **活动督导**　16 项现场记录，涵盖品牌展会、发布庆典、体育赛事、文娱研学。在「向野而生」里可以按年份和类别筛选。
- **项目与作品**　用「煎职」体验按天选班，看看测试工作台与天文馆研学护照的原型，也可以观看[《茅屋为秋风所破歌》](https://www.bilibili.com/video/BV1xS1izyEyQ/)和[《赵州匠魂》](https://www.bilibili.com/video/BV1g61izDE8Y/)。

## 下载与运行

按需选择一个分支。下载 ZIP 时，先点击上方对应的源码链接，再选择 **Code → Download ZIP**。使用 Git 可以把两版放在不同目录。

```bash
git clone --branch minimal --single-branch https://github.com/bro-xy/cxy-s-personal-website.git site-minimal
git clone --branch visual --single-branch https://github.com/bro-xy/cxy-s-personal-website.git site-visual
```

安装 Node.js 20.9 或以上版本，在所选目录运行 `npm ci`，再运行 `npm run dev`。两版同时预览时，第二个目录使用 `npm run dev -- --port 3001`。各分支的 README 包含页面说明、截图和构建步骤。

**2026 年 12 月 30 日**　[官网](http://nshmpp.cn/)运行此前发布的简约版。上图来自两个分支的本地构建。新版源码独立维护在 `minimal` 和 `visual`，`main` 保留历史代码及[原开发说明](https://github.com/bro-xy/cxy-s-personal-website/blob/d2e6a2628a5e18833bf09be2c1fae1ce8609ef9c/README.md)，本页提供版本导航。
