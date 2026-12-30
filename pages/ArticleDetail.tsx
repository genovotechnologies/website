import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTICLES, PRODUCTS } from '../constants';
import { Page } from '../components/Page';
import NotFound from './NotFound';

export default function ArticleDetail() {
  const { id } = useParams();
  const article = ARTICLES.find((a) => a.id === id);
  if (!article) return <NotFound />;
  const product = PRODUCTS.find((p) => p.id === article.related);
  return (
    <article className="note">
      <Page title={article.title} description={article.excerpt}>
        {article.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="actions justify-between">
          <Link to="/blog" className="inline-link">
            <ArrowLeft size={16} /> All notes
          </Link>
          {product && (
            <Link to={'/products/' + product.id} className="inline-link">
              Explore {product.name} <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </Page>
    </article>
  );
}
