import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Page } from '../components/Page';
import { ARTICLES } from '../constants';

export default function Blog() {
  const [topic, setTopic] = useState('All');
  const topics = ['All', ...new Set(ARTICLES.map((a) => a.category))];
  return (
    <Page
      title="Engineering notes"
      description="Short reads on the design decisions behind our products and research."
    >
      <div className="filters">
        {topics.map((t) => (
          <button key={t} className="btn" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="cards pair">
        {ARTICLES.filter((a) => topic === 'All' || topic === a.category).map((a) => (
          <Link className="product-card" key={a.id} to={'/blog/' + a.id}>
            <div className="card-top">
              <h2>{a.title}</h2>
              <ArrowUpRight size={20} />
            </div>
            <p>{a.excerpt}</p>
          </Link>
        ))}
      </div>
    </Page>
  );
}
