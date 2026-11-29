export function PageHead({ title, sub }: { title: string; sub?: string; crumb?: string }) {
  return (
    <div className="pagehead">
      <div className="container">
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
