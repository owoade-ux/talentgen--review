import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { getPost, formatDate } from '../lib/posts';
import NotFound from './NotFound';
import './Blog.css';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    if (post) document.title = `${post.title} | TalentGen`;
  }, [post]);

  if (!post) return <NotFound />;

  return (
    <article className="sec blog-post">
      <div className="post-inner">
        <Link to="/blog" className="post-back">← All articles</Link>
        <header className="post-head">
          {post.date && <time dateTime={post.date} className="blog-date">{formatDate(post.date)}</time>}
          <h1>{post.title}</h1>
          <p className="post-author">By {post.author}</p>
        </header>
        {post.image && <img src={post.image} alt={post.imageAlt} className="post-cover" />}
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        <aside className="post-cta">
          <h2>Where is growth costing you the most?</h2>
          <p>Talk it through with us in a 30-minute diagnostic. No slides, no pitch.</p>
          <a href="/#cta" className="btn btn-primary">Book a 30-minute diagnostic call →</a>
        </aside>
      </div>
    </article>
  );
}
