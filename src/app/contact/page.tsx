import type { Metadata } from "next";
import Image from "next/image";
import { createElement } from "react";
import { ArrowUpRight, Download, FileText, Mail, Phone } from "lucide-react";
import { ChapterPass, PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { SaveContactButton } from "@/components/contact/save-contact";
import { contact, resumes } from "@/content";

export const metadata: Metadata = {
  title: "联系我",
  description:
    "联系陈熙雅：电话 15005794616，邮箱 2641172506@qq.com，期望城市上海。",
};

const methods = [
  {
    label: "电话",
    value: contact.phone,
    href: `tel:${contact.phone}`,
  },
  {
    label: "邮箱",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    label: "期望城市",
    value: contact.city,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader scene="contact"
        eyebrow="联系我"
        title="有机会，来聊聊。"
        links={[["联系方式","contact-methods"],["下载简历","resumes"]]}
        description="需要活动督导，或想聊项目与实习机会，欢迎联系我。你也可以按岗位方向下载对应的简历。"
      >
        <address className="direct-contact">
          <a href={`mailto:${contact.email}`} aria-label={`写邮件给 ${contact.email}`}>
            <Mail aria-hidden="true" />
            <span>{contact.email}</span><ArrowUpRight aria-hidden="true" />
          </a>
          <a href={`tel:${contact.phone}`} aria-label={`拨打电话 ${contact.phone}`}>
            <Phone aria-hidden="true" />
            <span>{contact.phone}</span><ArrowUpRight aria-hidden="true" />
          </a>
        </address>
      </PageHeader>

      <Container className="pb-20">
        <section id="contact-methods" className="contact-spread" aria-labelledby="contact-name">
          <div>
            <h2 id="contact-name">联系方式</h2>
            <dl>
              {methods.map(({ label, value, href }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{href ? <a href={href}>{value}<ArrowUpRight size={19} aria-hidden /></a> : value}</dd>
                </div>
              ))}
            </dl>
            <SaveContactButton />
          </div>
          <figure id="wechat">
            <Image src="/images/wechat/personal-qr.jpg" alt="微信二维码" width={200} height={200} />
            <figcaption>
              <h3>微信联系</h3>
              <p>长按识别二维码</p>
              {createElement("wechat-copy", {},
                <span>chen2641172506</span>,
                <button type="button" hidden aria-live="polite">复制微信号</button>
              )}
            </figcaption>
          </figure>
        </section>
        <nav className="contact-links" aria-label="快速入口">
          <strong>快速入口</strong>
          <a href="/projects#project-development">古诗词练习小程序 <span>微信搜索体验</span> ↗</a>
          <a href="/projects">作品集完整展示 <span>前往项目页</span> ↗</a>
        </nav>
        <section id="resumes" className="resume-section" aria-labelledby="resume-title">
          <h2 id="resume-title">选择一份简历</h2>
          <div className="resume-options">
            {resumes.map((resume) => (
              <a
                key={resume.href}
                href={resume.href}
                download={resume.filename}
                className="resume-option"
              >
                <FileText aria-hidden size={25} strokeWidth={1.6} />
                <div>
                  <h3>{resume.title}</h3>
                  <p>{resume.description}</p>
                </div>
                <Download aria-hidden size={20} />
              </a>
            ))}
          </div>
        </section>

      </Container>
      <ChapterPass next="home" />
    </>
  );
}
