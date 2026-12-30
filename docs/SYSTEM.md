# 陈熙雅个人网站系统说明书

这是陈熙雅的个人网站。首页保留山行和生活照片，首屏介绍 AI 学习、周中软件测试实习、周末活动督导、SPIKE 教学与家教。三个入口分别直达「煎职」、督导经历和测试项目。访客可以先认识她，再了解软件开发、项目交付、测试、内容运营、活动和店铺经营经历。

自 2026 年 12 月 30 日起，本说明对应 [visual 分支](https://github.com/bro-xy/cxy-s-personal-website/tree/visual)的「向野而生」。[官网](http://nshmpp.cn/)使用[简约版](https://github.com/bro-xy/cxy-s-personal-website/tree/minimal)。两版分别维护，仓库截图与发布状态见各自的 README。

本地「向野而生（视觉效果版）」为本站唯一维护目录。以前的独立 HTML 预览已归档，下文涉及离线版的步骤仅供恢复旧预览时参考。日常工作直接在本目录开发、构建和测试，发布情况见[需求变更文档](REQUIREMENTS-CHANGELOG.md)。

## 视觉与排版

打开[视觉参考](STYLE.html)查看真实的字形、主色与用法。全站用墨蓝 `#103355` 写标题和导航，暖纸白 `#FCFAF3` 作阅读底色，日光黄 `#FFDC64` 标示入口和选中状态。山景上保留白色手写章节标题，橙色留给人物。进入正文后用宋体标题、黑体正文和等宽数字。照片保留原色。

七页共用 `public/trail/theme.css` 的颜色、字体、导航和页脚。`src/app/globals.css` 引入它并映射到 Tailwind 变量。独立版从七个 HTML 直接链接。调整主色时也要核对 `src/app/layout.tsx` 和离线页的 theme-color。调整阅读标题时使用 `--site-heading`。动效沿用 `--site-curve` 和 `--site-enter`，减少动态效果时禁用自动播放。

本站本地加载 Noto Sans SC 和 Noto Serif SC 的 WOFF2 子集，授权和版权信息在同目录的 `OFL.txt`。内文字体保留字重变化，标题用 600。新增内容中缺少的字由系统字体补齐。大量增字时用 FontTools 从两款字体重新提取站点文字，检查手机换行。同步离线版的字体文件和授权。

画面进入正文后，首页自述、项目索引、荣誉与技能排版、联系方式和页脚由 `public/trail/edition.css` 维护。页脚使用 `ridgeline.svg`，顶部返回锚点为 `#page-top`。离线预览也引用这两个文件，另用 `trail/home-passage.css` 和 `trail/preview.css` 衔接静态版布局。

## 页面和日常维护入口

| 页面 | 访客能看到什么 | 主要维护位置 |
| --- | --- | --- |
| 首页 `/` | 滚动山行、生活图集、作品地图、山间肖像与项目索引、近期活动和课堂小店入口 | `src/content/site.ts`、`src/components/home/` |
| 关于我 `/about` | 自我介绍、教育、实习、学生组织、荣誉和技能 | `src/content/about.ts` |
| 测试项目 `/testing` | IMS 销量报表系统、经销商管理平台的测试过程与结果 | `src/app/testing/page.tsx`、`src/content/projects.ts` |
| AI 项目 `/ai` | 煎职选班体验、测试工作台、天文馆研学护照、古诗词小程序 | `src/app/ai/page.tsx`、`public/journal/cases.js` |
| 作品集 `/projects` | 微课与动画获奖作品、古诗词小程序和公众号作品 | `src/content/projects.ts` |
| 兼职与副业 `/activities` | 督导介绍、展开的现场记录、SPIKE 编程课、家教反馈、1688 相框小店和采购助理 | `src/content/activities.ts`、`src/components/activities/` |
| 联系我 `/contact` | 联系渠道、微信二维码、电子名片、两种简历 | `src/app/contact/page.tsx`、`src/content/site.ts`、`public/resume/` |

首页作品地图后用真实山间照片和简短自述接回站主本人，六行索引分别链接到活动督导、测试、AI 学习、视频、公众号和小程序。首页旧 #project-development 锚点保留在索引上，完整小程序介绍只在项目页展示。小程序九个界面从 projects.ts 的 screenshots 读取。poetry-reader 以原比例展示九张界面，支持手势、方向键、按钮切换和大图预览。首页展示最近三场督导活动，支持按钮切换。兼职页直接展开全部经历，按类型和年份筛选。两处共用 field-journal，分别用 preview 与 full 模式，支持原图、缩略图、横滑、暂停与键盘操作。可见区域内的现场照片每 3.8 秒轮换，各场次独立控制。系统开启减少动态效果时，只提供手动切换。顶栏和页脚的简历入口都指向联系页的 `#resumes`。访客可以下载项目管理版或软件测试版。

## 微信分享和现场督导

给活动负责人分享时首选 `/activities`。这个页面不依赖首页的山行动画。姓名、蓝底证件照、现场分工、督导项目数、活动类别数和联系方式都由服务端生成。标题、分享摘要与图片在 `src/app/activities/page.tsx` 维护。分享图片采用 `src/content/site.ts` 的 portrait。正式构建前检查 NEXT_PUBLIC_SITE_URL，实际微信分享卡片以客户端显示为准。

`src/content/activities.ts` 中的 supervision 按 role 为督导的记录计数，每条记录计一项，跨月活动同样计一项。类别按 category 去重。首页、关于页、督导页和分享摘要共用项目数。照片仅用于浏览，不纳入个人经历统计。类别在 Activity 类型里维护。筛选器先选年份，再在当年项目中筛选类型。选回“年份”可恢复所有年份。未标明年份的活动仅在不限年份时出现。单条经历链接会重置筛选。

关于页列出煎职原型、SPIKE 课堂、家教反馈入口。个人优势围绕软件测试和兼职督导展开，维护位置为 `src/components/about/intro.tsx` 与 `src/content/about.ts`。两项业务系统的用例数合计为 800+，更新简历时同时复核 `enterpriseProjects` 中的分项数字和首页的测试入口、项目索引。电话用 tel 链接，微信号在 `/contact#wechat`，可复制或长按选择。

## 作品集、能力雷达与联系页

测试项目独立展示在 `/testing`。项目链接为 `#ims-sales-report` 和 `#dealer-platform`。用 question 说明测试重点，用 checks 记录各环节的分工。保留旧锚点 `/projects#project-testing` 作为入口。AI 辅助测试工作台原型在 `/ai#testing`。

作品集按微课与动画、小程序、公众号排列。微课 `#video-works` 依照原始设计说明书展示公众号预习、水墨视频讲解、小程序互动练习，含教学图、情感曲线和线下试讲。三人团队的竞赛作品和个人负责的小程序、公众号分别说明。原始问卷有多个版本，公开文案不使用冲突的回收数。动画保留 `#animation` 与哔哩哔哩入口。

在 `src/content/projects.ts` 更新小程序界面和公众号运营说明。账号按电脑五列、平板三列、手机两列展示完整的主页截图、账号名、定位和分工，点击可查看原图。诗行小筑公众号二维码和古诗词练习小程序码用途不同。关联交互在 `public/journal/folio.js`，共用样式在 `public/trail/folio.css`。现场照片和 AI 截图继续使用各自的查看器。

关于页 `#skills` 接在个人优势之后。五项自评数据在 `src/components/about/skill-radar.tsx`，完整图形随 HTML 输出。不要将静态页面保存为动画起点。联系方式的操作说明由链接 aria-label 朗读，图标与实际地址保持单行。

如果存在相邻的“个人网站风格重构”预览目录，在生产构建完成后从本站根目录运行 `python -X utf8 scripts/sync_chapters.py`，需安装 Beautiful Soup 4。脚本读取预览现有外壳，同步七页导航和页脚，更新作品、关于、测试、首页项目入口和活动列表等内容。测试页沿用 AI 项目页的离线外壳。脚本校验技能图、微课步骤、截图和本地引用，现场照的 data-original 也需指向本地。随后分别用浏览器检查 file 协议与 Next 构建，尤其注意移动端图表标签、公众号主页与职责、切图和邮件链接。

## AI 项目与竞赛作品

各页通过主导航进入 `/ai`。兼职通告系统介绍仅在 AI 项目页展示。页面内的 `#notice`、`#testing`、`#museum` 和 `#poetry` 分别对应通告、工作台、天文馆和小程序。说明当前开发阶段，区分 AI 辅助制作、原型中的本地演示和已经上线的功能。

「煎职」沿用 `/ai#notice`。首页学习状态、第五站和项目索引均可直达。V2.6 使用本地规则解析通告。选班示例来自原型内置的上海文创展签到协助，两个日期的时段和名额不同，按天计费。修改 `ShiftExample` 时将费率和界面示例一起核对。浏览器只计算勾选的天数与报酬，不收集报名资料或调用外部模型。五张手机预览按通告大厅、发布通告、核对班次、按日录用和兼职圈排序，文件为 `jianzhi-1.webp` 至 `jianzhi-5.webp`，尺寸为 780 × 1688。更新截图时使用内置示例，不向网站复制毕业设计原型源码。

原型截图使用演示数据，按项目名和编号保存到 `public/images/ai-previews/`。上海天文馆只展示完整网页开发预览，保留模拟设备与操作面板。用 `case-reader` 横向翻页、点开大图和局部放大，脚本在 `public/journal/cases.js`。小程序引用已有对话界面。两部获奖作品的封面位于 `public/images/competition/`，作品页 `#video-works` 的封面和文字入口共用各自的 `watchUrl`。

同步静态预览时更新七个页面的导航和页脚、profile.css、stories.css、共用脚本和相对链接。证件照、现场照和研学截图跟随正式版路径复制到 chapter-assets/images 下。生活照片保留 alt，去掉所有可见的个人照片图注，包括离线关于页的附加相册。

## 兼职记录、作品和简历怎么更新

首页「我走过的路」有六站。站名、正文、站点 ID 和顺序集中在 `src/content/trail.ts`。山路与作品地图在 `src/components/home/journey.tsx` 生成，作品地图仍为四块独立的作品路牌。封面、六站、生活碎片和作品地图放在同一层 `trail-story` 内，滚动时共用固定的山景。请保留 `src/app/page.tsx` 中的顺序和容器，否则相册与地图之间会露出分割线。顶栏显示姓名，首页主按钮进入督导经历，旁边是 800+ 条测试用例，个人介绍和关于我入口在项目索引上方。右上角地图按钮在沿途近景和俯瞰全景之间切换。两种视图都使用手绘画稿。作品地图的路牌切换手记，手记内的链接进入项目详情。

`src/components/home/trail-engine.tsx` 使用 Next Script 加载 `public/trail/journey.js`。脚本在原生滚动上用临界阻尼平滑播放进度，按站点 ID 恢复内页返回位置。`paintHiker` 计算脚步落点、膝肘关节和登山杖支撑位置，`landscape` 在同一画布绘制山景、前景草地、树林和木桥。资源为 `public/trail/step-*.webp`，修改开场姿势时要同步重录横竖屏首帧 `dawn.webp`、`dawn-phone.webp`。减少动态效果模式和高度不足一屏时使用按钮选站。样式在 `journey.css`，静态回退按照 data-scenery 选择各站的图像。第四站溪谷寻源取山谷近景，水面反光随滚动方向变化。第五站云岭传信在山脊夜空用星点连起纸飞机，站点链接读取可选的 href，静态画面使用 `summit.webp`。俯瞰与作品共用 `wild-vista.webp`。标题下方保留可访问的原文，白色笔迹来自透明的 `wild-road.webp`、`wild-life.webp` 和 `wild-work.webp`。更新画稿时核对横竖屏裁切、标题和正文对比度、路牌位置。

生活碎片使用 `src/content/site.ts` 的 `lifePhotos` 和 `src/components/home/life-gallery.tsx`。每张照片填写 src 和 alt，关于我页由 PageHeader 把同一份列表传给 journal-scene。独立版须同时更新首页的照片序列和关于我页的 data-album。山顶暮色之后，`journey.js` 按滚动距离移动人物和草坡，并逐渐拉远 `wild-vista.webp`。首页与关于我生活照每 3.2 秒自动翻页，鼠标悬停不暂停。手动换图后重新计时，点暂停后保持静止直到访客恢复轮播。首页另支持点击、横滑和方向键。减少动态效果时关闭自动翻页，使用静态山景。山路最后一站的按钮先进入生活碎片，再由相册的作品地图链接继续。作品地图选中路牌后显现金色轨迹。生活照只保留读屏所需的 alt，播放进度由 journey.js 的同一计时长度控制。调整站数时同时调整六站俯瞰图的曲线、路牌坐标及相应的绘制时机。调整相册高度需同步核对山谷拉远的距离和 `#life`、`#work-atlas` 两处定位。

运行 `scripts/sync_chapters.py` 同步离线版 `个人网站风格重构/index.html` 的首屏、山路和选站按钮，以及 AI 页完整内容、各章末尾链接和相对路径。脚本核对站点、按钮、静态背景数量及各章的往返链接。离线相册与正式站同序，更新时同时检查 `chapter-assets/images/avatar/` 的文件名与格式。将上述脚本、样式、画稿及 `chapter-route.css`、`paper-edge.svg` 复制到其 `trail/` 目录。离线版 `journey.css` 和 `chapter-route.css` 中的纸边遮罩内嵌同一 SVG 的 data URL，避免直接打开本地文件时被浏览器拦截。脚本可以直接加载，无需打包 Three.js。

六个内页共用 `src/components/page-header.tsx` 的 `ChapterPass`。「回到这段山路」返回首页对应站点。页尾顺序为关于我、项目与作品、兼职与副业、测试项目、AI 项目、联系我，再回到首页。测试和 AI 的锚点是 `/#stop-testing` 与 `/#stop-ai`。正文与章节跳转样式一起维护在 `public/trail/chapter-route.css`。四张 `folio-<页面名>.webp` 为透明标题笔迹，加载后覆盖 `brush-text` 原文。换标题需同时更新文字与字图。活动页使用 `folio-ford.webp` 木桥，其他站使用 `step-*.webp`。

`public/journal/scenes.js` 控制相册翻页、项目切换、现场照片和页首视差。联系页在 `src/app/contact/page.tsx` 直接渲染邮箱和电话链接，首屏与下方联系方式共用 `src/content/site.ts` 的 `contact` 数据。变更时一并更新独立版 `contact.html`。项目一次只展示当前项，检查小程序截图、微课、动画与公众号图片的正文锚点。修改素材路径时核对独立预览版 `chapter-assets/images/` 中的对应文件。同步独立 HTML 页的标题与页尾链接、`journal/scenes.js` 和 `trail/` 下的样式与画稿。

山行人物使用 `public/trail/step-hiker.webp`。发髻和帽子随上身移动，袖口、手指和杖柄随前臂移动。`prepareHiker` 加载时一次性裁出关节画稿，坐标以 1672 × 941 原画为准。换图时同步校正手肘、握把、膝盖与鞋踝的旋转中心。`landscape` 以行进距离驱动地面和落脚，四个停靠点处双脚接地。调整时检查正向、倒滚、换脚和六站的姿势。录制首帧时用 1728 × 972 与 780 × 1688 的画布，进度归零，只导出山景和人物。

六个内页通过 `RidgeAmbient` 共用首页的无字山景。更新画面时一并替换 `public/trail/` 下横屏和竖屏的 ridge 视频与首帧。模糊与遮罩在 `ambient.css`，宽度不超过 1000 像素时只显示静态背景，避免悬浮控件遮住正文。播放、暂停、减少动态效果和后台暂停在 `ambient.js`。

- **活动**。在 `src/content/activities.ts` 新增活动名称、手机目录简称 shortName、分类 category、角色、时间、简述和亲自负责的事项。现有活动角色均为督导。用唯一的 `slug` 标识活动，把照片放在 `public/images/activities/<slug>/` 并在活动条目里引用。暂时只有文字也可以更新，`photos` 使用空数组。活动直接使用现场照片，不再要求单独的场景插画。活动目录的布局与交互在 `public/journal/field.css` 和 `field.js`，链接 `/activities#event-<slug>` 直达对应记录。离线预览须同步首页与兼职页的 `field-journal` 结构、脚本、样式和相对素材路径。时间按 `YYYY` 或 `YYYY.MM` 填写。没有明确年份时可保留文字标记，仅在未指定年份时显示。上海小荧星中秋艺术季 `moon` 为 2026.10，冬季少儿艺术盛典 `winter-gala` 为 2026.12。新照片按编号存放并给 photos 传入第三个参数 "webp"。同月多场活动可以用 `sortDate` 保存 YYYY-MM-DD 格式的排序日期。
- **软件测试经历**。在 `src/content/about.ts` 更新求职方向、实习岗位与技能，实习经历可从 `/about#internships` 进入。两项测试项目在 `src/content/projects.ts` 的 `enterpriseProjects`，每项用 `metrics` 分别记录用例、缺陷和修复率。保留提交与发现、百分比与下限的区别。首页作品地图及项目入口摘要分别在 `src/components/home/journey.tsx` 和 `quick-links.tsx`。同步独立版的首页、关于我、测试项目、作品集和联系页。
- **副业和作品**。1688 店铺、家教、SPIKE 课程老师及采购助理经历在 `otherWorks`。照片按编号放入 `public/images/notes/<id>/` 并在 notePhotos 中写图注。首页取课堂第三张和其他相册首张作入口。活动页用 #spike、#tutoring 和 #shop 直达，三个相册共用 field-journal 的大图查看器。小店只露出前三张，href 指向店铺。家教条目把桌面照放在 photos，先展示 feedback 中按时间排列的三段微信原话，再展示桌面照。feedback 每段保留 858 像素宽的节选、真实高度和读屏文字。三段合为一个放大预览，照片与截图通过 field-journal 切换。不要把带有头像、联系方式或无关私聊的原始图放进网站。同步脚本会替换离线版 #tutoring 并检查截图数量。项目、公众号和视频作品在 `projects.ts`。在 `videoWorks` 中维护作品名、奖项、分工和简介。提供 `video` 后显示站内播放器，可配封面 `poster` 和字幕 `captions`。如果完整版由视频平台托管，在 `watchUrl` 填写观看地址。大型原片保存在原始素材位置，作品站用封面、压缩预览和观看链接展示。
- **简历和联系**。简历 PDF 放在 `public/resume/`，在 `site.ts` 的 `resumes` 中设置下载名称、说明和路径。软件测试版文件名为 `chenxiya-resume-testing.pdf`，独立版使用 `chapter-assets/resume/` 下的同名副本。更换简历时核对岗位方向、实习日期和浏览器实际下载内容，保留另一份简历。改联系方式时同步检查联系页、页脚和电子名片。

## 开发和发布

项目使用 Next.js App Router、React、TypeScript 和 Tailwind CSS。Framer Motion 用于滚动入场。「向野而生」的横屏与竖屏分别使用 `public/trail/dawn.webp` 和 `dawn-phone.webp`。首页标题保留 HTML 文字，笔触来自 `ink.webp`，换标题须同步替换字图。导航图案为 `peak.svg`，微课配图为 `autumn.webp`。封面的排版和入场效果在 `cover.css`，花瓣与指针交互在 `breeze.js`。切到后台、封面离开视野或按下暂停时停绘。系统偏好减少动态效果时默认暂停。照片和 PDF 由 `public/` 提供，内容主要从 `src/content/` 读取。独立 HTML 预览使用同名 trail 资源，生活照路径指向 chapter-assets。首页、兼职和简历区的基础样式在 `src/app/personal.css`。

首页「精选微课」从作品集的微课条目读取名称和奖项。

关于我、作品集、兼职与副业及联系页共用 `src/components/page-header.tsx`。页首使用照片或小程序双屏实图，版式位于同目录的 `chapters.css`。在相应页面的 `links` 中维护页内目录，锚点对应正文的分区 ID。本地重构预览的六个内页 HTML 共用 `chapters.css` 和 `chapters.js`，静态照片、二维码、两份简历与名片从 `chapter-assets/` 读取。

内页互动组件在 `public/journal/scenes.js`，动效样式在同目录的 `scenes.css`。关于页翻照片，作品页切换展台并跳转作品，联系页直接展示电话和邮箱。督导页首使用证件照和真实项目统计，点击看现场进入完整记录。静态预览在 `个人网站风格重构/journal/` 使用相同组件与图像。图片轮播支持暂停、按钮和横滑，跟随系统减少动态效果偏好。

本地用 Node.js 20.9 或更高版本。首次运行时执行 `npm ci`，用 `npm run dev` 预览。改完后运行 `npm run lint` 和 `npm run build`，再检查受影响页面在桌面和手机上的显示。修改活动时实际切换筛选和照片。修改简历时实际下载 PDF。

构建使用 Next.js standalone 输出。部署前确认生产环境的 `NEXT_PUBLIC_SITE_URL`，并随 standalone 产物提供 `public/` 和 `.next/static/`。服务器上的更新方式和命令参见[部署说明](../DEPLOY.md)。仓库提交后按站主确认的安排发布。发布后打开公开地址核对页面、图片和下载，并把结果补进[需求变更文档](REQUIREMENTS-CHANGELOG.md)。

## 开发记录

每次新需求和内容更新都追加日期与摘要。实现后补上涉及页面、验证结果和发布状态，和相应修改一起提交到 GitHub。对路由、内容结构或发布方式有影响的修改，也同步更新本说明书。
