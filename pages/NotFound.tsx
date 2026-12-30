import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Page } from '../components/Page';
import { PRODUCTS } from '../constants';

const destinations = [
  ['Products', '/products'],
  ['Research', '/research'],
  ['Company', '/about'],
  ['Team', '/team'],
  ['Careers', '/careers'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
  ...PRODUCTS.map((p) => [p.name, '/products/' + p.id]),
];

export default function NotFound() {
  const [query, setQuery] = useState('');
  const matches = destinations.filter(([name]) => name.toLowerCase().includes(query.toLowerCase().trim()));
  return (
    <Page
      title="Page not found"
      description="We couldn’t find that page. Search our site or go back to the homepage."
    >
      <Link className="inline-link" to="/">
        <ArrowLeft size={16} /> Back home
      </Link>
      <input
        className="search"
        type="search"
        aria-label="Search pages"
        value={query}
        placeholder="Search pages"
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="flex flex-wrap gap-6 max-w-2xl">
        {matches.map(([name, path]) => (
          <Link key={path} className="inline-link" to={path}>
            {name} <ArrowRight size={14} />
          </Link>
        ))}
        {!matches.length && <p role="status">No matching pages.</p>}
      </div>
    </Page>
  );
}
