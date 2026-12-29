export const trailStops = [
  { slug: "about", place: "林口晨光", title: "从山口出发。", note: "我是陈熙雅。趁山里的雾还没散，一起走一段吧。", sign: "关于我" },
  { slug: "projects", place: "雪岭湖畔", title: "山背后，有一片湖。", note: "走到开阔的地方，停下来看看我做过的小程序、微课和项目。", sign: "项目与作品" },
  { slug: "activities", place: "林间木桥", title: "在路上遇见人。", note: "周末常在赛事、车展和研学活动做督导。换一个现场，就遇见一群新朋友。", sign: "兼职活动" },
  {
    slug: "testing", place: "溪谷寻源", title: "一笔销量，怎么算？",
    note: "我从原始销售记录算起，用 Excel 逐项复核报表里的 50 多个指标。",
    sign: "测试项目",
  },
  {
    slug: "ai", place: "云岭传信", title: "只报一天，行吗？",
    note: "群里一条通告招好几天，谁哪天能来？我边学 AI，边把这个问题做成了兼职报名系统「煎职」。",
    sign: "看看煎职", href: "/ai#notice",
  },
  { slug: "contact", place: "山顶暮色", title: "一起看看日落。", note: "路走到这里，正好聊两句。你也可以在这里找到我的联系方式和简历。", sign: "联系我" },
] as const;

export type TrailSlug = typeof trailStops[number]["slug"];

export function stationLabel(slug: TrailSlug) {
  const i = trailStops.findIndex(stop => stop.slug === slug);
  return [String(i + 1).padStart(2, "0"), trailStops[i].place] as const;
}
