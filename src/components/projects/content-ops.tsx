import Image from "next/image";
import { contentAccounts } from "@/content";

export function ContentOps() {
  return (
    <section id="wechat-operations" className="work-chapter" aria-labelledby="accounts-title">
      <p className="work-label">内容策划与制作</p>
      <h2 id="accounts-title">公众号运营</h2>
      <p className="work-lead">我运营自己的「诗行小筑」，也参与过企业、学校、学院和青少年服务中心的公众号工作。点开封面，可以查看公众号主页截图。</p>
      <div className="press-wall">
        {contentAccounts.map((acc, i) => (
          <article key={acc.name}>
            <a className="press-cover" data-view={acc.name + " · 公众号主页"} href={acc.image} aria-label={`放大查看${acc.name}公众号主页`}>
              <Image src={acc.image} width={1206} height={2622} alt={acc.coverAlt + "推文封面"}
                style={{width: `${1206 / (acc.coverWidth ?? 1158) * 100}%`, transform: `translate(-50%, -${acc.coverTop / 2622 * 100}%)`}} unoptimized />
              <span aria-hidden>↗</span>
            </a>
            <div className="press-copy">
              <p className="press-kind">{acc.positioning}</p>
              <h3>{acc.name}</h3>
              <p>{acc.responsibility}</p>
            </div>
            {i === 0 && (
              <figure className="scan-code">
                <a href="/images/wechat/poetry-qr.jpg" data-view="诗行小筑 · 公众号二维码">
                  <Image src="/images/wechat/poetry-qr.jpg" alt="诗行小筑公众号二维码" width={1086} height={1164} unoptimized />
                </a>
                <figcaption><strong>关注「诗行小筑」</strong>长按识别公众号二维码</figcaption>
              </figure>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
