import type { Education, Honor, Role, SkillGroup } from "./types";
import { site } from "./site";
import { supervision } from "./activities";

export const basicInfo: { label: string; value: string }[] = [
  { label: "姓名", value: "陈熙雅" },
  { label: "英文名", value: site.englishName },
  { label: "MBTI", value: site.personality },
  { label: "出生年月", value: "2004 年 3 月" },
  { label: "籍贯", value: "浙江义乌" },
  { label: "学历", value: "本科在读" },
  { label: "学校", value: "上海第二工业大学 · 软件工程" },
  { label: "发展方向", value: "软件测试 · 兼职督导" },
  { label: "期望城市", value: "上海" },
  { label: "当前状态", value: site.status },
];

export const intro = [
  {
    title: "软件测试",
    skill: "从业务规则里找出容易漏测的地方",
    detail: "在阙天商务，我参与了 IMS 销量报表和经销商管理平台的测试，累计设计 800+ 条测试用例。遇到销量偏差，我会从原始数据重新计算，逐项核对折算规则，再把复现步骤交给开发，跟进修复和回归。",
    link: "查看企业测试经历",
    href: "/testing",
  },
  {
    title: "兼职督导",
    skill: "安排好每个岗位，把现场的交接做细",
    detail: "在奔驰车展，我负责人员分工和现场管控，和销售老师确认试驾安排，邀请并引导有意向的观众。到了少儿演出现场，我根据台上进度，和带队老师核对下一组演员的到场情况。",
    link: `查看 ${supervision.count} 项督导记录`,
    href: "/activities#activity-log",
  },
];

export const sideProjects = "我最近在学 AI，把督导排班时遇到的问题做成了「煎职」原型。周末除了带活动，我也当 SPIKE 编程老师，给中小学生辅导数学和计算机。平时还做公众号运营，经营一家 1688 相框小店。";

export const education: Education[] = [
  {
    school: "上海第二工业大学",
    degree: "本科（专升本）",
    major: "软件工程",
    period: "2025.09 - 2027.06",
    courses: [
      "软件测试",
      "计算机网络",
      "数据库",
      "软件项目管理",
      "需求工程",
      "移动软件开发",
    ],
  },
  {
    school: "上海城建职业学院",
    degree: "大专",
    major: "计算机及应用技术",
    period: "2022.09 - 2025.06",
    courses: [
      "计算机操作系统",
      "数据结构与算法",
      "Python 程序设计基础",
      "SSM 框架",
      "机器学习",
    ],
  },
];

export const studentOrgs: Role[] = [
  {
    org: "学生会学术部负责人",
    role: "策划与统筹",
    period: "在校期间",
    points: [
      "策划组织学院及校级学术活动，制作活动宣传推文",
      "配合各部门完成大型活动落地，协助党委老师开展学生工作",
    ],
  },
  {
    org: "金海通讯社社长",
    role: "内容运营",
    period: "在校期间",
    points: [
      "负责校官方账号运营管理，辅助党委宣传部完成校园宣传工作",
      "统筹内容产出与账号日常维护",
    ],
  },
];

export const internships: Role[] = [
  {
    org: "上海阙天商务信息咨询有限公司",
    role: "软件测试实习生",
    period: "2024.06 - 2025.03 / 2026.03 - 至今",
    highlight: true,
    points: [
      "参与 IMS 销量报表系统和经销商管理平台的需求评审，梳理业务规则，编写测试计划和用例",
      "执行 Web 功能测试，记录缺陷，协助开发定位问题并跟进修复和回归测试",
      "用 Jira 跟进项目进度，协调开发与客户，整理归档测试报告、验收材料和项目文档",
    ],
  },
  {
    org: "上海触众信息科技有限公司",
    role: "运营实习生",
    period: "2025.06 - 2025.09",
    points: [
      "负责品牌官方社群（微信、小红书等）日常运营维护，协助发布活动话题",
      "运用 AI 工具辅助撰写社群及小红书互动文案与活动内容，提升内容产出效率",
      "通过 Excel 系统整理社群用户反馈、常见问题与优质内容，建立归档与需求跟踪机制",
      "协助积分数据导出、清理与汇总，支持积分运营与用户激励项目",
    ],
  },
  {
    org: "义乌市青年之家青少年综合服务中心",
    role: "社工实习生",
    period: "2023.06 - 2023.09",
    points: [
      "负责公众号编辑制作、视频剪辑与照片处理，完成活动内容输出",
      "负责活动摄像及氛围引导，协助活动现场执行",
      "协助社工站项目管理与运营，负责青益书屋管理和运营",
      "负责对接个别案例，积累沟通与协调能力",
    ],
  },
];

export const honors: Honor[] = [
  {
    title: "蓝桥杯全国软件和信息技术专业人才大赛 · 软件测试赛 国家级二等奖",
    level: "国家级",
    year: "2026",
  },
  {
    title: "蓝桥杯全国软件和信息技术专业人才大赛 · 软件测试赛 省级一等奖",
    level: "省级",
    year: "2026",
  },
  {
    title: "全国大学生软件测试大赛 省级二等奖",
    level: "省级",
    year: "2025",
  },
  {
    title: "上海市大学生计算机设计大赛 一等奖",
    level: "市级",
    year: "2026",
  },
  {
    title: "中国大学生计算机设计大赛 三等奖",
    level: "国家级",
    year: "2026",
  },
  {
    title: "上海市优秀毕业生",
    level: "市级",
    year: "2025",
  },
  {
    title: "大学生金融智能工程应用创新大赛 二等奖",
    level: "省级",
    year: "2024",
  },
  {
    title: "「互联网 +」大学生创新创业大赛 上海市铜奖",
    level: "市级",
    year: "2023",
  },
  {
    title: "「互联网 +」大学生创新创业大赛 校赛一等奖",
    level: "校级",
    year: "2023",
  },
  {
    title: "金砖国家技能大赛机器学习与大数据（决赛）三等奖",
    level: "国家级",
    year: "2023",
  },
  {
    title: "「知行杯」大学生社会实践大赛 校赛一等奖",
    level: "校级",
    year: "2023",
  },
  {
    title: "校一等奖学金",
    level: "校级",
    year: "2023",
  },
  {
    title: "校优秀共青团干部",
    level: "校级",
    year: "2024",
  },
  {
    title: "校学生会优秀工作人员",
    level: "校级",
    year: "2023",
  },
  {
    title: "校志愿先进个人",
    level: "校级",
    year: "2023",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "AI 辅助开发与内容创作",
    level: "项目实践",
    items: ["拆解需求", "交互原型", "辅助编程", "核对测试场景", "活动文案"],
  },
  {
    category: "测试方法与实践",
    level: "熟练掌握",
    items: ["Web / H5 / 小程序测试", "服务端接口测试", "单元测试", "等价类划分", "边界值分析", "场景法", "判定表", "缺陷跟踪与回归", "测试左移与右移"],
  },
  {
    category: "自动化与持续集成",
    level: "熟悉",
    items: ["Python / 面向对象编程", "Requests", "Pytest", "Selenium", "Logging", "Jenkins"],
  },
  {
    category: "数据库与数据核验",
    level: "熟悉",
    items: ["MySQL", "Oracle", "SQL 多表查询", "Redis 缓存测试", "Excel / VLOOKUP", "WPS"],
  },
  {
    category: "测试与协作工具",
    level: "熟练掌握",
    items: ["Git", "Postman", "JMeter", "Jira", "Xshell", "Navicat"],
  },
  {
    category: "项目与文档",
    level: "熟练掌握",
    items: ["需求分析", "项目进度管理", "跨团队协调", "测试计划与报告", "用户操作手册编写"],
  },
  {
    category: "内容创作",
    level: "熟悉",
    items: ["公众号推文制作", "摄影", "海报制作", "3D 建模"],
  },
  {
    category: "前后端开发",
    level: "了解",
    items: ["Java", "Spring", "Vue", "MongoDB"],
  },
];

export const certificates: string[] = [
  "1+x 职业技能证书",
  "大学英语四级",
  "上海市计算机一级",
];

export const selfEvaluation =
  "我习惯提前想一遍哪里容易出错。做测试时，把边界条件写进用例。做督导时，把关键时间、人员和交接对象写进分工表。";
