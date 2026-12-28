import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { contact, nav, site } from "@/content";

export function Footer() {
  return (
    <footer className="trail-end">
      <div>
        <div className="end-grid">
          <div>
            <Link href="/" className="end-name">{site.name}</Link>
            <p>{site.slogan}</p>
          </div>
          <div>
            <strong>联系</strong>
            <a href={`tel:${contact.phone}`}>电话 · {contact.phone}</a>
            <a href={`mailto:${contact.email}`}>邮箱 · {contact.email}</a>
            <p>期望城市 · {contact.city}</p>
          </div>
          <nav aria-label="页尾导航">
            <strong>导航</strong>
            {nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
          <a href="#page-top" className="end-top" aria-label="回到顶部"><ArrowUp aria-hidden size={22} /></a>
        </div>
        <div className="end-line">
          <span>© {new Date().getFullYear()} {site.name} · 用作品说话</span>
          <span>Shanghai · Software Engineering</span>
        </div>
      </div>
    </footer>
  );
}
