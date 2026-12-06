import { Link } from 'react-router';
import './Blog.css';

export default function NotFound() {
  return (
    <section className="sec blog-page">
      <div className="blog-inner">
        <div className="sec-head">
          <span className="eb">404</span>
          <h1>We couldn&rsquo;t find <em>that page.</em></h1>
          <p className="blog-intro">It may have moved, or the link may be mistyped.</p>
        </div>
        <Link to="/" className="btn btn-primary">Back to the homepage →</Link>
      </div>
    </section>
  );
}
