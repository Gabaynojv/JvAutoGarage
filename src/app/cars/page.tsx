import React, { Suspense } from 'react';
import CarsClient from './CarsClient';

export default function CarsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading cars...</div>}>
      {/* CarsClient is a client component that uses useSearchParams and other client-only hooks */}
      <CarsClient />
    </Suspense>
  );
}
