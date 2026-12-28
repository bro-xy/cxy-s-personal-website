import type { ContentAccount, Project, VideoWork } from "./types";

export const videoWorks: VideoWork[] = [
  {
    title: "《茅屋为秋风所破歌》",
    format: "微课",
    awards: ["全国三等奖", "上海市一等奖"],
    role: "三人团队 · 作品负责人、微课制作",
    poster: "/images/competition/poem.webp",
    overview: "秋风卷茅，群童抱茅，入夜又下起了雨。我们用水墨动画还原杜甫笔下的三个场景，带学生读懂他如何从自家屋破，想到天下寒士。课后还能在小程序里和 AI 杜甫对话，练习默写。",
    watchUrl: "https://www.bilibili.com/video/BV1xS1izyEyQ/",
  },
  {
    title: "《赵州匠魂》",
    format: "动画",
    awards: ["全国三等奖"],
    role: "数媒动漫与短片赛道 · 三人团队 · 动画制作",
    poster: "/images/competition/animation.webp",
    overview: "赵州桥为什么能屹立千年？我们从祖孙俩的一场问答讲起。手握鸡蛋的实验解释了拱形怎样受力，洪水涨落则让人看清桥肩小拱怎样泄洪。团队用 Blender 制作三维动画，以 Cycles 渲染，最后用剪映完成后期。",
    watchUrl: "https://www.bilibili.com/video/BV1g61izDE8Y/",
  },
];

export const enterpriseProjects: Project[] = [
  {
    slug: "ims-sales-report",
    name: "IMS 销量报表系统",
    role: "Web 功能测试",
    period: "2024.07 - 2025.02",
    category: "enterprise",
    overview:
      "药企 CDMS 中的销量报表模块，把经销商的原始销售数据按渠道归属和折算规则汇总，用于分析销量、核对业绩和计算奖金。",
    metrics: [
      { label: "设计用例", value: "300+" },
      { label: "提交缺陷", value: "80+" },
      { label: "缺陷修复率", value: "96%" },
    ],
    points: [
      "参与 10+ 次需求评审，梳理流向匹配、销量折算、渠道归属和同比计算规则，设计正常、边界和异常场景的用例。",
      "用 Excel 和 VLOOKUP 关联原始流向与主数据，独立复算折算销量、分渠道销售额和目标达成率等 50+ 项核心指标。",
      "从上传数据测到报表发布，检查筛选、明细钻取、分页排序、角色权限，以及大批量导出的稳定性和数据一致性。",
      "跟进缺陷修复和多轮回归，输出测试报告，支持月度初版、终版报表发布和跨年数据调整。",
    ],
    tags: ["等价类划分", "边界值分析", "场景法", "Excel / VLOOKUP"],
  },
  {
    slug: "dealer-platform",
    name: "经销商管理平台",
    role: "Web 功能测试",
    period: "2024.08 - 2024.12",
    category: "enterprise",
    overview:
      "面向数百家医药经销商的渠道管理平台，对接主数据、SAP 和 OA 系统，覆盖经销商准入、订单审批、返利核算和应收账款核销。",
    metrics: [
      { label: "设计用例", value: "500+" },
      { label: "发现缺陷", value: "120+" },
      { label: "缺陷修复率", value: "≥96%" },
    ],
    points: [
      "参与需求调研和评审，澄清业务规则，编写测试计划。结合流程图，用等价类、边界值、场景法和判定表设计用例。",
      "主导各模块功能测试，重点验证证照临期管控、多级审批、订单流转、返利池、应收核销、权限隔离和报表导出。",
      "用 SQL 核对数据库记录，用 Excel 复算金额，协助开发定位接口交互和计算问题，跟进修复并完成多轮回归。",
      "配合客户完成用户验收测试（UAT），为内部员工和经销商编写培训手册与操作指南。",
    ],
    tags: ["判定表", "SQL / Excel", "回归测试", "用户验收"],
  },
];

export const indieProject: Project = {
  slug: "poetry-miniapp",
  name: "古诗词练习微信小程序",
  role: "产品策划 · 独立开发 · 上线负责人",
  period: "2026.02 - 2026.04（已上线）",
  category: "indie",
  overview:
    "面向学生群体的对话式古诗词学习小程序，已正式上线微信小程序平台。",
  points: [
    "主导产品全流程策划，完成需求文档、功能规格、系统设计等全套文档输出",
    "设计「AI 诗人对话」核心交互，搭配阅读、选择、默写、赏析、贪吃蛇填空等多元学习模式",
    "基于 Taro + React + TypeScript 独立完成开发，全程负责功能测试、问题修复与平台审核上线",
  ],
  tags: ["Taro", "React", "TypeScript", "产品策划", "独立开发", "已上线"],
  screenshots: [
    { src: "/images/miniapp/01-home.png", label: "首页" },
    { src: "/images/miniapp/02-read.png", label: "阅读模式" },
    { src: "/images/miniapp/03-choice.png", label: "选择题练习" },
    { src: "/images/miniapp/04-dictation.png", label: "默写模式" },
    { src: "/images/miniapp/05-analysis.png", label: "赏析模式" },
    { src: "/images/miniapp/06-poet.png", label: "诗人对话" },
    { src: "/images/miniapp/07-modes.png", label: "模式选择" },
    { src: "/images/miniapp/08-ai-chat.jpg", label: "AI 对话" },
    { src: "/images/miniapp/09-game.jpg", label: "贪吃蛇填空" },
  ],
  qrcode: "/images/miniapp/qrcode.jpg",
};

export const contentAccounts: ContentAccount[] = [
  {
    name: "诗行小筑",
    positioning: "个人诗词文化分享号",
    responsibility: "全平台内容策划、推文撰写与排版，打造古诗词学习内容矩阵",
    image: "/images/wechat/shixingxiaozhu.jpg",
  },
  {
    name: "阙天咨询",
    positioning: "企业官方服务号",
    responsibility: "行业内容更新、业务推文排版，配合项目输出品牌内容",
    image: "/images/wechat/quetianzixun.jpg",
  },
  {
    name: "上海第二工业大学",
    positioning: "校官方公众号",
    responsibility: "配合党委宣传部完成校园活动宣传、官方通知发布、内容编审",
    image: "/images/wechat/sspudev.jpg",
  },
  {
    name: "义乌市青少年综合服务中心",
    positioning: "官方青少年服务号",
    responsibility: "活动预告、公益宣传、日常推文制作与视频剪辑",
    image: "/images/wechat/ywqsn.jpg",
  },
  {
    name: "城建 AI 智绘未来",
    positioning: "学院官方公众号",
    responsibility: "配合党委老师完成学院活动宣传；负责宣传推文制作、照片拍摄、视频制作剪辑",
    image: "/images/wechat/chengjianai.jpg",
  },
];
