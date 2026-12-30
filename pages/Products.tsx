import React from 'react';
import ProductCard from '../components/ProductCard';
import { Page } from '../components/Page';
import { PRODUCTS } from '../constants';

export default function Products() {
  return (
    <Page
      title="Products and projects"
      description="Explore our tools for AI teams and our work on operating systems, compilers, and developer infrastructure."
    >
      <div className="cards pair">
        {PRODUCTS.map((p) => (
          <ProductCard product={p} key={p.id} />
        ))}
      </div>
    </Page>
  );
}
