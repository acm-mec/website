import { posts } from "../data/posts";
import Container from "../components/ui/Container";
import BlogPostCard from "../components/shared/BlogPostCard";

export default function Blog() {
  const publishedPosts = posts.filter((p) => p.status === "published").sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <section className="py-16 md:py-24">
      <Container>
        <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-4">
          Blog
        </p>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-ink tracking-tight leading-[1.08] mb-8">
          Tech Articles & Tutorials
        </h1>
        <p className="text-base font-body text-ink-muted leading-relaxed mb-12 max-w-2xl">
          Student-written technical articles, workshop write-ups, and tutorials from the ACM MEC community.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
