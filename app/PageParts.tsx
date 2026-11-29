import Link from "next/link";

export function PageHead({ title, sub, crumb }: { title: string; sub?: string; crumb?: string }) {
  return (
    <div className="pagehead">
      <div className="container">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/">Home</Link> <span aria-hidden="true">›</span> <span aria-current="page">{crumb ?? title}</span>
        </nav>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
    </div>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="block" id={id} aria-labelledby={`${id ?? title}-h`.replace(/\s+/g, "-")}>
      <div className="container">
        <h2 className="title" id={`${id ?? title}-h`.replace(/\s+/g, "-")}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
