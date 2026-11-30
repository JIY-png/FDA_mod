import { PageHead, Section } from "../PageParts";
import { posts } from "../content";

export const metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <PageHead title="Blog" sub="Tips and stories from the FDA." />
      <Section id="posts" title="Latest posts">
        <div className="grid blog-grid">
          {posts.map((p) => (
            <article className="card blog-card" key={p.slug}>
              <img className="blog-img" src={p.img} alt={p.alt} width={480} height={270} loading="lazy" />
              <div className="blog-body">
                <time dateTime={p.date} className="muted">{p.date}</time>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
