import { PageHead, Section } from "../PageParts";
import { posts } from "../content";

export const metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <PageHead title="Blog" sub="Tips and stories from the FDA." />
      <Section id="posts" title="Latest posts">
        <div className="grid">
          {posts.map((p) => (
            <article className="card" key={p.slug}><h3>{p.title}</h3><time dateTime={p.date} className="muted">{p.date}</time><p>{p.body}</p></article>
          ))}
        </div>
      </Section>
    </>
  );
}
