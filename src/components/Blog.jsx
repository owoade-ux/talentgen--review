import { useEffect } from 'react';
import { Link } from 'react-router';
import { getPosts, formatDate } from '../lib/posts';
import './Blog.css';

export const BLOG_TITLE = 'Insights | TalentGen Blog';

export default function Blog() {
  const posts = getPosts();

  useEffect(() => {
    document.title = BLOG_TITLE;
  }, []);

  return (
    <section className="sec blog-page">
      <div className="blog-inner">
        <div className="sec-head">
          <span className="eb">Insights</span>
          <h1>Notes on strategy, operations <em>and people.</em></h1>
          <p className="blog-intro">
            Practical thinking for founders and leadership teams building
            high-performing organisations in Nigeria and across Africa.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="blog-empty">New articles are on the way. Check back soon.</p>
        ) : (
          <div className="blog-grid">
            {posts.map((p) => (
              <article key={p.slug} className="blog-card">
                <Link to={`/blog/${p.slug}`} className="blog-card-link">
                  {p.image && (
                    <img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" className="blog-card-img" />
                  )}
                  <div className="blog-card-body">
                    {p.date && <time dateTime={p.date} className="blog-date">{formatDate(p.date)}</time>}
                    <h2>{p.title}</h2>
                    {p.description && <p>{p.description}</p>}
                    <span className="blog-read">Read article →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
