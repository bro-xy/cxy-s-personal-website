import type { Contact, NavItem } from "./types";

export const site = {
  name: "陈熙雅",
  englishName: "lvy",
  personality: "ENFJ",
  title: "软件测试实习生 / 活动督导 / SPIKE 老师 / 家教",
  slogan: "从一隅裂缝里生长，走向更辽阔的山野与世界。",
  status: "软件测试实习中 · AI 学习中",
  location: "上海",
} as const;

export const nav: NavItem[] = [
  { label: "首页", href: "/" },
  { label: "关于我", href: "/about" },
  { label: "测试项目", href: "/testing" },
  { label: "AI 项目", href: "/ai" },
  { label: "作品集", href: "/projects" },
  { label: "兼职与副业", href: "/activities" },
  { label: "联系我", href: "/contact" },
  { label: "下载简历", href: "/contact#resumes" },
];

export const contact: Contact = {
  phone: "15005794616",
  email: "2641172506@qq.com",
  city: "上海",
};

export const hero = {
  greeting: "嗨，我是",
  subtitle:
    "周中在公司，我会把一笔销量从头算一遍，看报表对不对。周末在活动现场，我要确认每个岗位谁来、几点到。做 SPIKE 老师和家教时，我喜欢先听孩子讲讲自己的思路。忙完这些，我喜欢往山里走。",
};

export const lifePhotos = [
  { src: "/images/avatar/about-01.jpg", alt: "经幡下的旅行照" },
  { src: "/images/avatar/about-09.webp", alt: "湖边读书" },
  { src: "/images/avatar/about-08.jpg", alt: "山间远眺" },
  { src: "/images/avatar/about-10.webp", alt: "餐桌边的剪刀手" },
  { src: "/images/avatar/about-03.jpg", alt: "书架之间" },
  { src: "/images/avatar/about-11.webp", alt: "夜色里的汉服" },
  { src: "/images/avatar/about-02.jpg", alt: "和朋友合影" },
  { src: "/images/avatar/about-13.webp", alt: "穿汉服逛园子" },
  { src: "/images/avatar/about-05.jpg", alt: "桌边的手作时光" },
  { src: "/images/avatar/about-12.webp", alt: "黑裙与夜景" },
  { src: "/images/avatar/about-04.jpg", alt: "日常自拍" },
  { src: "/images/avatar/about-14.webp", alt: "湖边倚栏" },
  { src: "/images/avatar/about-07.jpg", alt: "镜子里的我" },
  { src: "/images/avatar/about-06.jpg", alt: "日落时分" },
];

export const portrait = "/images/avatar/portrait.jpg";

export const resumes = [
  {
    title: "项目管理简历",
    description: "企业项目协调、交付跟进、活动统筹与独立开发。",
    href: "/resume/chenxiya-resume.pdf",
    filename: "陈熙雅-项目管理简历.pdf",
  },
  {
    title: "软件测试简历",
    description: "软件测试工程师实习方向，含企业系统测试、接口自动化与竞赛奖项。",
    href: "/resume/chenxiya-resume-testing.pdf",
    filename: "陈熙雅-软件测试简历.pdf",
  },
] as const;
