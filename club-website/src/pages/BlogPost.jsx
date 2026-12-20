import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { posts } from "../data/posts";
import Container from "../components/ui/Container";
import Badge from "../components/ui/Badge";
import StatusMeta from "../components/ui/StatusMeta";
import { formatDate } from "../utils/dates";

export default function BlogPost() {
  const { id } = useParams();

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <section className="py-24">
        <Container>
          <div className="text-center max-w-md mx-auto">
            <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-4">
              404
            </p>
            <h1 className="text-3xl font-display font-semibold text-ink mb-4">
              Post not found
            </h1>
            <p className="text-base font-body text-ink-muted mb-8">
              This article doesn't exist — it may have been removed or the URL is wrong.
            </p>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 font-body text-sm text-ink-muted hover:text-indigo transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo focus:ring-offset-1 rounded mb-8 group"
            >
              <ArrowLeft size={14} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform duration-150" />
              Back to Blog
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24">
      <Container>
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 font-body text-sm text-ink-muted hover:text-indigo transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo focus:ring-offset-1 rounded mb-8 group"
        >
          <ArrowLeft size={14} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform duration-150" />
          Back to Blog
        </Link>

        <div className="max-w-2xl">
          {post.coverImage && (
            <div className="mb-6 rounded-md overflow-hidden border border-rule bg-paper-raised/50">
              <img
                src={post.coverImage}
                alt={post.alt || post.title}
                className="w-full h-64 object-cover"
                loading="lazy"
              />
            </div>
          )}
          <StatusMeta id={post.id} status={post.status} />
          <h1 className="text-4xl md:text-5xl font-display font-bold text-ink tracking-tight leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-8">
            <span>{post.author}</span>
            <span className="text-rule">·</span>
            <span>{formatDate(post.date)}</span>
          </div>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-8">
              {post.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          )}
          <div className="prose prose-neutral max-w-none font-body text-ink leading-relaxed">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </Container>
    </section>
  );
}
