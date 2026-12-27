import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, Code, Megaphone } from "lucide-react";
import { otherWorks, recentActivities } from "@/content";
import { videoWorks } from "@/content/projects";
import { ActivityLog } from "@/components/activities/activity-log";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const fieldLinks = [
  {
    title: "项目测试",
    description: "在 IMS 报表里复算销量，在经销商管理平台验证订单审批、返利和核销。",
    href: "/projects#project-testing",
    icon: ClipboardCheck,
  },
  {
    title: "公众号运营",
    description: "诗行小筑，以及在校园、企业和青少年服务机构做过的内容。",
    href: "/projects#wechat-operations",
    icon: Megaphone,
  },
  {
    title: "项目开发",
    description: "从产品策划到正式上线，我做的古诗词练习微信小程序。",
    href: "/projects#project-development",
    icon: Code,
  },
];

export function QuickLinks() {
  const microcourse = videoWorks.find((work) => work.format === "微课");

  return (
    <section id="current-work" className="home-work" aria-labelledby="home-work-title">
      <Container>
        <div className="home-work-heading">
          <h2 id="home-work-title">项目与经历</h2>
          <Link href="/about" className="site-text-link">
            更多关于我 <ArrowUpRight aria-hidden size={16} />
          </Link>
        </div>
        {microcourse && (
          <Link className="home-film-feature" href="/projects#video-works">
            <span>精选微课</span>
            <strong>{microcourse.title}</strong>
            <small>{microcourse.awards.join(" · ")}</small>
            <ArrowUpRight size={20} aria-hidden />
          </Link>
        )}
        <div className="home-field-links">
          {fieldLinks.map(({ title, description, href, icon: Icon }, index) => (
            <Reveal key={href} y={17} delay={(index % 3) * .06}>
              <Link href={href} className="home-field-link">
                <Icon aria-hidden size={23} strokeWidth={1.6} />
                <h3>{title}</h3>
                {description && <p>{description}</p>}
                <ArrowUpRight className="field-arrow" aria-hidden size={18} />
              </Link>
            </Reveal>
          ))}
        </div>
        <ActivityLog activities={recentActivities.slice(0, 3)} preview />
        <div className="home-notes">
          {otherWorks.map(({ id, title, photos }) => {
            if (!photos?.length) return null;
            const cover = id === "spike" ? photos[2] ?? photos[0] : photos[0];
            return (
              <Link key={id} href={`/activities#${id}`}>
                <Image src={cover.src} alt={cover.alt} width={460} height={310}
                  sizes="(max-width:660px) 32vw, 360px" />
                <strong>{title}<span aria-hidden="true">↗</span></strong>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
