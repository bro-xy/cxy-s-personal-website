import type { Activity, OtherWork } from "./types";

/** 生成活动照片路径 */
const photos = (slug: string, count: number, extension = "jpg") =>
  Array.from(
    { length: count },
    (_, i) => `/images/activities/${slug}/${String(i + 1).padStart(2, "0")}.${extension}`,
  );

export const activities: Activity[] = [
  {
    slug: "ep-power",
    category: "品牌展会",
    shortName: "EP 电力展",
    name: "EP 电力展 · 海康威视与曜视爱谱展台",
    role: "督导",
    period: "2026.12",
    sortDate: "2026-12-03",
    summary: "在上海新国际博览中心，协调展台接待、参观引导和产品演示。",
    points: [
      "开馆前确认人员到岗，核对接待台、智能巡视展区和机器人展区的分工",
      "根据展台客流安排引导，及时把有产品咨询需求的观众交接给讲解人员",
    ],
    photos: photos("ep-power", 5, "webp"),
  },
  {
    slug: "runway",
    category: "发布庆典",
    shortName: "时装周",
    name: "梦笙文化·空中云端时装周品牌发布大秀",
    role: "督导",
    period: "2026.11",
    sortDate: "2026-11-21",
    summary: "在候场区和秀场之间，协调童装走秀的彩排与出场。",
    points: [
      "彩排时按品牌核对小模特的出场顺序和站位，带队熟悉上下场路线",
      "根据台上进度通知下一组候场，协调工作人员引导观众和退场队伍分流",
    ],
    photos: photos("runway", 6, "webp"),
  },
  {
    slug: "winter-gala",
    category: "文娱研学",
    shortName: "冬季盛典",
    name: "小荧星冬季少儿艺术盛典",
    role: "督导",
    period: "2026.12",
    summary: "从大厅集合到舞台谢幕，协调小演员分组、候场和合影。",
    points: [
      "按节目顺序组织各组小演员集合，与带队老师确认人数和候场位置",
      "衔接舞台与大厅合影区，引导各组依次拍照、离场",
    ],
    photos: photos("winter-gala", 6, "webp"),
  },
  {
    slug: "glc",
    category: "品牌展会",
    shortName: "奔驰车展",
    name: "梅赛德斯-奔驰 GLC / GLE 户外车展",
    role: "督导",
    period: "2026.10",
    summary: "在广富林车展安排人员分工，和销售老师对接试驾邀请与现场引导。",
    points: [
      "安排各岗位的工作，确认人员到岗，协调现场秩序与岗位衔接",
      "与销售老师确认试驾安排，邀请有意向的观众试驾并做好现场引导",
    ],
    photos: photos("glc", 7, "webp"),
  },
  {
    slug: "launch",
    category: "发布庆典",
    shortName: "萌象发布会",
    name: "萌象品牌发布会暨全国首家展厅开幕仪式",
    role: "督导",
    period: "2026.09",
    summary: "从嘉宾入座到展厅参观，协调发布会各环节的人员和时间。",
    points: [
      "按流程表核对舞台、嘉宾席和展厅布置，安排接待人员到岗",
      "协调嘉宾入场、开幕仪式与展厅参观，提醒各岗位提前就位",
    ],
    photos: photos("launch", 4, "webp"),
  },
  {
    slug: "factory",
    category: "发布庆典",
    shortName: "工厂落成",
    name: "纳福希智能工厂落成仪式",
    role: "督导",
    period: "2026.09",
    summary: "在厂区门前和仪式现场之间，协调来宾签到、合影与入座。",
    points: [
      "检查签到区、合影区和户外会场的布置，确认各处的引导位置",
      "协调礼仪接待和来宾入座，按仪式进度调度现场人员",
    ],
    photos: photos("factory", 5, "webp"),
  },
  {
    slug: "run",
    category: "体育赛事",
    shortName: "健康跑",
    name: "上海数据集团健康跑",
    role: "督导",
    period: "2026.10",
    summary: "沿途检查路线标识，和各点位的同事一起组织起跑与完赛分流。",
    points: [
      "赛前检查起点拱门、围挡和路线标识，安排沿线人员驻点",
      "协调选手集结与出发，完赛时引导选手分流",
    ],
    photos: photos("run", 3, "webp"),
  },
  {
    slug: "moon",
    category: "文娱研学",
    shortName: "中秋艺术季",
    name: "上海小荧星中秋艺术季",
    role: "督导",
    period: "2026.10",
    summary: "在舞台和候场区之间，按节目单协调小演员的出场顺序。",
    points: [
      "按节目单核对候场顺序，协调叫号、上台和退场",
      "安排家长与观众入座，演出结束后组织颁奖合影",
    ],
    photos: photos("moon", 5, "webp"),
  },
  {
    slug: "benz-testdrive",
    category: "品牌展会",
    shortName: "奔驰体验",
    name: "上海奔驰纯电 GLC 产品体验活动",
    role: "督导",
    period: "2026.08",
    summary: "统筹现场执行流程，把控活动节点与人员分工。",
    points: [
      "统筹现场执行流程，把控活动节点与人员分工",
      "负责嘉宾接待、物料管理与突发情况协调，保障品牌体验活动顺利落地",
    ],
    photos: photos("benz-testdrive", 3),
  },
  {
    slug: "spinning-top",
    category: "体育赛事",
    shortName: "陀螺赛",
    name: "上海市霸旋陀螺挑战赛",
    role: "督导",
    period: "2026.07",
    summary: "统筹协调选手、裁判与志愿者，管控活动全流程与时间节点。",
    points: [
      "统筹协调选手、裁判与志愿者，管控活动全流程与时间节点",
      "管理活动物料，完成物资清点、分发与回收，处理现场突发状况",
    ],
    photos: photos("spinning-top", 6),
  },
  {
    slug: "study-tour",
    category: "文娱研学",
    shortName: "研学活动",
    name: "研学课程活动",
    role: "督导",
    period: "2026.01",
    summary: "负责研学课程与活动的组织策划与现场执行。",
    points: [
      "负责研学课程与活动的组织策划与现场执行",
      "引导学员完成研学任务，维护现场秩序与学习氛围",
    ],
    photos: photos("study-tour", 4),
  },
  {
    slug: "smg-camping",
    category: "文娱研学",
    shortName: "城市露营",
    name: "SMG 青年城市露营交友活动",
    role: "督导",
    period: "2025.10",
    summary: "参与现场统筹、嘉宾对接与氛围引导。",
    points: [
      "参与现场统筹、嘉宾对接与氛围引导",
      "协助活动物料管理与秩序维护，提升参与者体验",
    ],
    photos: photos("smg-camping", 4),
  },
  {
    slug: "love-festival",
    category: "文娱研学",
    shortName: "青年爱情节",
    name: "虹口青年爱情节",
    role: "督导",
    period: "2025.09",
    summary: "负责现场秩序维护与氛围引导，保障活动流程顺畅推进。",
    points: [
      "负责现场秩序维护与氛围引导",
      "保障活动流程顺畅推进",
    ],
    photos: photos("love-festival", 4),
  },
  {
    slug: "frog-storytelling",
    category: "文娱研学",
    shortName: "演讲比赛",
    name: "小青蛙讲故事演讲比赛",
    role: "督导",
    period: "2025.06 - 2025.08",
    summary: "参与活动策划与执行，协助选手报名、流程设计与现场支持。",
    points: [
      "参与活动策划与执行，协助完成选手报名、流程设计与现场支持",
      "负责现场物料管理与选手对接，保障活动顺利推进",
    ],
    photos: photos("frog-storytelling", 4),
  },
  {
    slug: "community-festival",
    category: "文娱研学",
    shortName: "社区节",
    name: "上海西郊闲人社区节",
    role: "督导",
    period: "2025",
    summary: "协助现场统筹与秩序维护，完成物料管理与嘉宾对接。",
    points: [
      "协助现场统筹与秩序维护",
      "完成物料管理与嘉宾对接工作",
    ],
    photos: photos("community-festival", 4),
  },
  {
    slug: "marathon",
    category: "体育赛事",
    shortName: "上海马拉松",
    name: "上海马拉松",
    role: "督导",
    period: "2024.12",
    summary: "参与大型赛事现场执行，负责物资分发、秩序维护与氛围引导。",
    points: [
      "参与大型赛事现场执行",
      "负责物资分发、秩序维护与氛围引导",
    ],
    photos: photos("marathon", 3),
  },
];

function notePhotos(folder: string, captions: string[]) {
  return captions.map((alt, index) => ({
    src: `/images/notes/${folder}/${String(index + 1).padStart(2, "0")}.webp`,
    alt,
  }));
}

export const otherWorks: OtherWork[] = [
  {
    id: "spike",
    title: "SPIKE 编程课",
    description: "我带孩子们搭模型、写程序。按下运行键，看看模型怎么动，再一起找出和预想不一样的地方。",
    photos: notePhotos("spike", [
      "屏幕上的程序和桌上的积木模型", "运行搭好的模型",
      "一起挑零件、拼搭积木", "在电脑上调试程序",
    ]),
  },
  {
    id: "tutoring",
    title: "家教辅导",
    description: "课余教中小学生计算机和数学。先听孩子讲一遍自己的思路，找到卡住的那一步，再一起把题拆开。",
    photos: notePhotos("tutoring", ["辅导时摊在桌上的课本和练习题"]),
    feedback: [
      {
        src: "/images/notes/tutoring/reply.png", height: 336,
        alt: "家长说「谢谢哈」，我回复「没事呢。她自己挺愿意学的」",
      },
      {
        src: "/images/notes/tutoring/02.webp", height: 220,
        alt: "家长说「这次期中考试进步了很多，她自己也很开心」",
      },
      {
        src: "/images/notes/tutoring/progress.png", height: 338,
        alt: "家长说「你帮了大忙了」「之前数学都不及格，现在进步了很多」",
      },
    ],
  },
  {
    id: "shop",
    title: "我的 1688 相框小店",
    description: "店里有木色小方框，也有横版摆台。把一句喜欢的话装进框里，放在每天都能看见的地方。",
    href: "https://shop2a57862444370.1688.com/",
    photos: notePhotos("shop", [
      "木色方框与书法画芯", "红底金元宝横版摆台", "桌上的新年小方框",
      "不同字样的木纹相框", "彩色书法小摆台", "人间富婆招财框", "爆单金色摆台", "新年礼品相框组合",
    ]),
  },
  {
    id: "procurement",
    title: "采购助理",
    description:
      "协助采购经理对接物料供应商，做询价、比价与样品评估，参与供应商筛选和合作对接。",
  },
];

function activityDate(activity: Activity) {
  if (activity.sortDate) return activity.sortDate;

  if (!/^\d{4}/.test(activity.period)) return "";
  const [periodStart] = activity.period.split(" - ");
  const [year, month = "00", day = "00"] = periodStart.split(".");
  return [year, month, day].join("-");
}

export const recentActivities = [...activities].sort((first, second) =>
  activityDate(second).localeCompare(activityDate(first)),
);

const supervisorRecords = activities.filter(({ role }) => role === "督导");
export const supervision = {
  count: supervisorRecords.length,
  categories: [...new Set(supervisorRecords.map(({ category }) => category))],
};
