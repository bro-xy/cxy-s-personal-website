import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/container";

export function PageHeader({ eyebrow, title, description, links }: {
  eyebrow: string;
  title: string;
  description: string;
  links: [string, string][];
}) {
  return <header className="chapter-header">
    <Container>
      <p className="chapter-label">{eyebrow}</p>
      <div className="chapter-spread">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <nav className="chapter-index" aria-label={eyebrow + "页内导航"}>
        {links.map(([label,id]) => <a key={id} href={"#" + id}>{label}<ArrowDownRight size={14} aria-hidden /></a>)}
      </nav>
    </Container>
  </header>;
}
