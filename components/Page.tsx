import React, { useEffect } from 'react';

export function usePage(title: string, description: string) {
  useEffect(() => {
    document.title = title + ' | Genovo Technologies';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}

export function Page({
  title,
  description,
  children,
}: React.PropsWithChildren<{
  title: string;
  description: string;
}>) {
  usePage(title, description);
  return (
    <div className="page wrap">
      <h1>{title}</h1>
      {children}
    </div>
  );
}
