import Link from "next/link";

export function AIProjects() {
  return (
    <section className="notice-invite" id="ai-projects">
      <p>从现场到开发</p>
      <h2>把兼职群里的通告，做成报名系统</h2>
      <p>一条消息里写了几天的班次，每天的工时和名额却各不相同。我把这些在现场遇到的问题，做成了毕业设计里的双角色原型。</p>
      <Link href="/ai">看兼职通告系统与其他 AI 项目 ↗</Link>
    </section>
  );
}
