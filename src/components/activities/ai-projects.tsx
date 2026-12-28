import Image from "next/image";

const previews = [
  ["cover", "星际寻梦学生端封面"],
  ["halls", "选择家园、宇宙、征程展区"],
  ["moon", "月相放映机中的上弦月"],
] as const;

export function AIProjects() {
  return (
    <section id="ai-projects" className="practice" aria-labelledby="practice-title">
      <p className="practice-label">近期项目</p>
      <h2 id="practice-title">我怎样用 AI 做项目</h2>
      <p className="practice-intro">我用 AI 拆解需求、写出原型，再亲手走一遍流程，核对内容和交互。</p>
      <article className="museum-study">
        <div>
          <p className="stage-mark">学生端 · 开发预览</p>
          <h3>上海天文馆研学项目<br />《星际寻梦》</h3>
          <p>我参与开发互动研学护照，用 AI 辅助把观察任务做成交互页面。比如「月相放映机」，孩子拖动月球，就能看到从地球上观察到的亮面怎样变化。我再逐项核对操作提示和答题反馈。</p>
          <p className="museum-scale">3 个展区　13 个观察站　65 道挑战题</p>
        </div>
        <div className="demo-screens" role="group" aria-label="查看星际寻梦开发截图">
          {previews.map(([name, alt]) => {
            const src = `/images/field-demos/${name}.webp`;
            return (
              <a key={name} href={src} data-photo={alt} aria-label={`放大${alt}`}>
                <Image src={src} alt={alt} width={720} height={960} sizes="(max-width:760px) 56vw, 305px" />
              </a>
            );
          })}
        </div>
      </article>
      <div className="practice-pair">
        <article>
          <p className="stage-mark">开发中</p>
          <h3>AI 辅助测试工作台</h3>
          <p>最近我在用 AI 辅助搭建测试工作台原型。拿采购审批来说，我把申请人、系统和审批人的操作串成流程，再检查金额刚好达到上限、超过上限、被退回时，系统各该怎么处理。需求一改，我就能沿着流程找到要重新验证的步骤。</p>
        </article>
        <article>
          <p className="stage-mark">微信小程序 · 已上线</p>
          <h3>古诗词里的 AI 诗人对话</h3>
          <p>我独立策划、开发并上线了「古诗词练习」。学生可以从读诗切换到和诗人对话，把读不懂的一句直接拿来问，再回到原诗练习和默写。</p>
          <a href="/projects#project-development">看小程序界面 <span aria-hidden>↗</span></a>
        </article>
      </div>
    </section>
  );
}
