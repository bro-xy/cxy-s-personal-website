import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hero, site, supervision, otherWorks, recentActivities, videoWorks } from "@/content";
import { ActivityLog } from "@/components/activities/activity-log";
import { Container } from "@/components/ui/container";

const film = videoWorks.find((work) => work.format === "微课");
const fieldLinks: { title: string; description: string; id: string; href?: string }[] = [
  {
    title: "活动督导",
    description: `在上海做过 ${supervision.count} 项现场督导，负责人员分工、物料和流程衔接。`,
    id: "supervision",
    href: "/activities",
  },
  {
    title: "AI 实践",
    description: "上海天文馆研学项目、测试工作台与古诗词里的 AI 对话。",
    id: "ai-practice",
    href: "/activities#ai-projects",
  },
  ...(film ? [{
    title: "精选微课",
    description: film.title + "　" + film.awards.join(" · "),
    id: "video-works",
  }] : []),
  {
    title: "项目测试",
    description: "在 IMS 报表里复算销量，在经销商管理平台验证订单审批、返利和核销。",
    id: "project-testing",
  },
  {
    title: "公众号运营",
    description: "诗行小筑，以及在校园、企业和青少年服务机构做过的内容。",
    id: "wechat-operations",
  },
  {
    title: "项目开发",
    description: "从产品策划到正式上线，我做的古诗词练习微信小程序。",
    id: "project-development",
  },
];

export function QuickLinks() {
  return (
    <section id="current-work" className="home-work" aria-labelledby="home-work-title">
      <Container>
        <div className="author-spread">
          <figure>
            <Image src="/images/avatar/about-08.jpg" alt="陈熙雅在山间眺望远处的群峰" width={1080} height={1080} sizes="(max-width:760px) 92vw, 460px" />
          </figure>
          <div className="author-intro">
            <p className="chapter-label"><b>04</b> 项目与经历</p>
            <h2 id="home-work-title">{hero.greeting}{site.name}。</h2>
            <p>{hero.subtitle}</p>
            <Link href="/about" className="author-more">更多关于我 <ArrowUpRight aria-hidden size={18} /></Link>
            <nav className="work-directory" aria-label="项目与经历">
              {fieldLinks.map(({ title, description, id, href }) => (
                <Link key={id} id={id} href={href ?? `/projects#${id}`}>
                  <strong>{title}</strong><span>{description}</span><ArrowUpRight aria-hidden size={18} />
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <ActivityLog activities={recentActivities.slice(0, 3)} preview />
        <div className="home-notes">
          {otherWorks.map(({ id, title, photos }) => {
            if (!photos?.length) return null;
            const cover = id === "spike" ? photos[2] ?? photos[0] : photos[0];
            return (
              <Link key={id} href={`/activities#${id}`}>
                <Image src={cover.src} alt={cover.alt} width={460} height={310}
                  sizes="(max-width:760px) 30vw, 360px" />
                <strong>{title}<span aria-hidden="true">↗</span></strong>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
