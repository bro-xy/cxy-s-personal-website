import { createElement } from "react";
import { supervision } from "@/content";
import Link from "next/link";
import Script from "next/script";
import "../../../public/trail/cover.css";

export function Hero() {
  return (
    <section className="wild-cover" aria-labelledby="home-heading">
      <picture className="wild-still">
        <source media="(max-aspect-ratio: 1/1)" srcSet="/trail/dawn-phone.webp" />
        {/* The first frame of each camera doubles as a no-script poster. */}
        <img src="/trail/dawn.webp" alt="红衣徒步者背着行囊，沿开满雏菊的山坡向雪山出发。" fetchPriority="high" />
      </picture>
      {createElement("summit-wind", { "aria-hidden": true })}
      <div className="wild-copy">
        <h1 id="home-heading"><span>向野而生</span></h1>
        <p className="wild-motto">
          <Link href="/ai#notice"><strong>边学 AI</strong>，边做兼职排班工具「煎职」<span aria-hidden>↗</span></Link>
        </p>
        <p className="wild-summary">周中是软件测试实习生，周末在活动现场带队。<br />课余教 SPIKE 编程，也做数学和计算机家教。</p>
        <div className="wild-actions">
          <Link className="wild-enter" href="/activities"><span>督导 {supervision.count} 项活动</span><span aria-hidden>→</span></Link>
          <Link className="wild-about" href="/testing" aria-label="查看测试项目，累计设计 800 多条测试用例">设计 800+ 条测试用例 <span aria-hidden>↗</span></Link>
        </div>
      </div>
      <div className="wild-footer">
        <span>山行夜宿 · 孤身万里 · 天高任鸟飞</span>
        <a href="#journey-title">向下探索 <span aria-hidden>⌄</span></a>
        <button type="button" className="wild-switch" hidden aria-label="暂停山行动画" />
      </div>
      <Script src="/trail/breeze.js" strategy="afterInteractive" />
    </section>
  );
}
