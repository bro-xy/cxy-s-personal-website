import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hero, site, supervision, otherWorks, recentActivities, videoWorks } from "@/content";
import { ActivityLog } from "@/components/activities/activity-log";
import { Container } from "@/components/ui/container";

const fieldLinks: { title: string; description: string; id: string; href?: string }[] = [
  {
    title: "活动督导",
    description: `在上海做过 ${supervision.count} 项现场督导，负责人员分工、物料和流程衔接。`,
    id: "supervision",
    href: "/activities",
  },
  {
    title: "测试项目",
    href: "/testing",
    description: "实习期间设计了 800+ 条测试用例，覆盖销量报表、订单审批、返利和核销。",
    id: "project-testing",
  },
  {
    title: "AI 学习中",
    description: "我把群里反复核对的排班表，做成了可以按天报名的「煎职」。",
    id: "ai-practice",
    href: "/ai#notice",
  },
  {
    title: "微课与动画",
    description: videoWorks.map(work => work.title).join("、") + "，计算机设计大赛获奖作品。",
    id: "video-works",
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
