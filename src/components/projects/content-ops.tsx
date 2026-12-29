import Image from "next/image";
import { contentAccounts } from "@/content";

export function ContentOps() {
  return (
    <section id="wechat-operations" className="work-chapter" aria-labelledby="accounts-title">
      <p className="work-label">内容策划与制作</p>
      <h2 id="accounts-title">公众号运营</h2>
      <p className="work-lead">我参与运营过 {contentAccounts.length} 个公众号，负责选题、撰稿、排版、编审和活动拍摄。</p>
      <div className="account-grid">
        {contentAccounts.map(acc => (
          <article key={acc.name}>
            <a className="account-screen" data-view={acc.name + " · 公众号主页"} href={acc.image} aria-label={`放大查看${acc.name}公众号主页`}>
              <Image src={acc.image} width={1206} height={2622} alt={acc.name + "公众号主页"} unoptimized />
            </a>
            <h3>{acc.name}</h3>
            <p className="press-kind">{acc.positioning}</p>
            <p>{acc.responsibility}</p>
          </article>
        ))}
        <figure className="scan-code">
          <a href="/images/wechat/poetry-qr.jpg" data-view="诗行小筑 · 公众号二维码">
            <Image src="/images/wechat/poetry-qr.jpg" alt="诗行小筑公众号二维码" width={1086} height={1164} unoptimized />
          </a>
          <figcaption><strong>关注「诗行小筑」</strong>长按识别公众号二维码</figcaption>
        </figure>
      </div>
    </section>
  );
}
