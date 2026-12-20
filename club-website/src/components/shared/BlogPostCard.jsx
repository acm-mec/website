import { Link } from "react-router";
import { formatDate } from "../../utils/dates";
import Badge from "../ui/Badge";
import StatusMeta from "../ui/StatusMeta";

/**
 * BlogPostCard — preview card for a blog post.
 * cover image (optional) → StatusMeta (#{id} + dot) → title → author + date → excerpt → tag badges → "Read more"
 */
export default function BlogPostCard({ post }) {
  return (
    <article className="border border-rule rounded-md p-6 hover:border-indigo hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 group">
      {post.coverImage && (
        <div className="mb-4 rounded-md overflow-hidden border border-rule bg-paper-raised/50">
          <img
            src={post.coverImage}
            alt={post.alt || post.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
      )}
      <StatusMeta id={post.id} status={post.status} />
      <h3 className="text-xl md:text-2xl font-display font-semibold text-ink tracking-tight mb-2">
        <Link to={`/blog/${post.id}`} className="hover:text-indigo transition-colors duration-150">
          {post.title}
        </Link>
      </h3>
      <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-3">
        <span>{post.author}</span>
        <span>·</span>
        <span>{formatDate(post.date)}</span>
      </div>
      <p className="text-base font-body text-ink-muted leading-relaxed mb-4">
        {post.excerpt}
      </p>
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-6">
          {post.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      )}
      <Link
        to={`/blog/${post.id}`}
        className="inline-flex items-center gap-1 font-body text-sm font-medium text-indigo hover:text-[--color-indigo-hover] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo focus:ring-offset-1 rounded"
      >
        Read more
        <span className="ml-0.5">→</span>
      </Link>
    </article>
  );
}
