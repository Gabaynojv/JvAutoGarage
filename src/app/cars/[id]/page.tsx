import React, { Suspense } from 'react';
import CarDetailClient from './CarDetailClient';

export default async function CarDetailPage({ params }: { params?: Promise<{ id: string }> }) {
  // `params` is expected to be a Promise according to Next's generated PageProps; resolve it.
  const resolvedParams = params ? await params : undefined;
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading car...</div>}>
      <CarDetailClient params={resolvedParams as { id: string }} />
    </Suspense>
  );
}
