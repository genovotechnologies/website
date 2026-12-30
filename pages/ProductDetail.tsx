import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { DataExample } from '../components/Examples';
import { Page } from '../components/Page';
import { PRODUCTS } from '../constants';
import NotFound from './NotFound';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === (id === 'tosinlang' ? 'tocinlang' : id));
  if (!product) return <NotFound />;
  return (
    <Page title={product.name} description={product.description}>
      <section className="split detail">
        <div>
          <p>{product.longDescription}</p>
          <div className="actions">
            {product.liveUrl ? (
              <a href={product.liveUrl} className="btn primary">
                Visit {product.name} <ArrowUpRight size={18} />
              </a>
            ) : (
              <Link to="/contact" className="btn primary">
                Contact the team <ArrowRight size={17} />
              </Link>
            )}
            {product.githubUrl && (
              <a href={product.githubUrl} className="btn">
                <Github size={18} />
                GitHub
              </a>
            )}
          </div>
        </div>
        <ol>
          {product.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ol>
      </section>
      {product.id === 'synthos' && <DataExample />}
      <Link className="inline-link" to="/products">
        All products and projects <ArrowRight size={17} />
      </Link>
    </Page>
  );
}
