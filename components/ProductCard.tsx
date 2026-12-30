import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';

export default function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon;
  return (
    <Link to={'/products/' + product.id} className="product-card">
      <div className="card-top">
        <Icon size={34} strokeWidth={1.55} />
        <h2>{product.name}</h2>
        <ArrowUpRight size={21} />
      </div>
      <p>{product.description}</p>
    </Link>
  );
}
