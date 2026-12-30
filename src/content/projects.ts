import type { ContentAccount, Project } from "./types";

export const enterpriseProjects: Project[] = [
  {
    slug: "ims-sales-report",
    name: "IMS 销量报表系统",
    role: "项目助理（兼测试）",
    period: "2024.07 - 2025.02",
    category: "enterprise",
    overview:
      "为制药企业搭建全链路销量数据统计分析系统，支持多维度可视化展示与定期报表输出，服务销售与管理层日常决策。",
    points: [
      "对接客户澄清需求口径，梳理业务逻辑与数据字段规则，同步变更需求至开发团队",
      "通过 Jira 看板跟进开发进度、协调迭代节奏，定期向项目经理同步风险与进展",
      "设计 300+ 条测试用例，用 Excel 复算销量等 50+ 项指标，提交 80+ 个缺陷并跟进回归测试",
    ],
    tags: ["需求分析", "Jira 看板", "功能测试", "缺陷跟踪", "项目推进"],
  },
  {
    slug: "dealer-platform",
    name: "经销商管理平台",
    role: "项目助理（兼测试）",
    period: "2024.08 - 2024.12",
    category: "enterprise",
    overview:
      "搭建经销商全流程数字化管理平台，实现渠道运营可视化、规范化管控。",
    points: [
      "设计 500+ 条测试用例，覆盖订单审批、返利核算、应收核销与角色权限",
      "用 SQL 核对记录，结合 Excel 复算金额，发现 120+ 个缺陷并跟进修复",
      "主导全流程功能测试，组织项目验收，撰写用户培训手册，保障系统平稳交付",
    ],
    tags: ["需求文档", "测试用例", "跨团队协调", "项目验收", "培训手册"],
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

export const aiProjects = [
  {
    title: "煎职 · 兼职报名与排班",
    stage: "毕业设计 · V2.6 交互原型",
    question: "一条通告招两天，只能去一天怎么办？",
    detail: "我把兼职群里的通告拆成每天的班次。兼职同学按空闲时间报名，领队逐日核对名额和录用名单。原型用本地规则解析模拟通告。",
    screens: [
      { src: "jianzhi-1", alt: "通告大厅" },
      { src: "jianzhi-3", alt: "核对班次" },
      { src: "jianzhi-4", alt: "按日录用" },
    ],
  },
  {
    title: "AI 辅助测试工作台",
    stage: "软件测试 · 交互原型",
    question: "采购金额刚好等于预算，谁来审批？",
    detail: "我用采购审批的演示数据，让 AI 帮我找出需求里没写清的条件，再逐项核对预算边界、超额审批和申请人能否自行审批。",
    screens: [{ src: "testing-2", alt: "采购审批的跨角色流程图" }],
  },
  {
    title: "上海天文馆《星际寻梦》",
    stage: "AI Passport · 开发预览",
    question: "移动月球，看到的月相会怎样变？",
    detail: "我参与开发了互动研学护照，用 AI 辅助把课程拆成观察任务。学生在三个展区的 13 个站点探索，边看展品，边完成 65 道挑战题。",
    screens: [{ src: "museum-3", alt: "研学护照中的月相放映机" }],
  },
];

export const competitionWorks = [
  {
    title: "《茅屋为秋风所破歌》",
    format: "水墨微课",
    awards: "全国三等奖 · 上海市一等奖",
    poster: "/images/competition/poem.webp",
    detail: "自家的屋顶被风掀翻，杜甫为什么想到天下寒士？我们用水墨画面讲这首诗，再把课前导读和课后练习放进「诗行小筑」公众号与「古诗词练习」小程序。",
    url: "https://www.bilibili.com/video/BV1xS1izyEyQ/",
  },
  {
    title: "《赵州匠魂》",
    format: "三维动画",
    awards: "全国三等奖",
    poster: "/images/competition/animation.webp",
    detail: "一枚鸡蛋和赵州桥有什么关系？我们用祖孙俩握鸡蛋的实验讲清拱形受力，再用 Blender 做出洪水涨落的过程，展示桥肩上的小拱怎样帮助泄洪。",
    url: "https://www.bilibili.com/video/BV1g61izDE8Y/",
  },
];
