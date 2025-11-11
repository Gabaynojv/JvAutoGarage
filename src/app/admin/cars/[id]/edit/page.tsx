import React, { Suspense } from 'react';
import EditCarClient from './EditCarClient';

export default async function EditCarPage({ params }: { params?: Promise<{ id: string }> }) {
  const resolvedParams = params ? await params : undefined;
  return (
    <Suspense fallback={<div className="space-y-8">Loading editor...</div>}>
      <EditCarClient params={resolvedParams as { id: string }} />
    </Suspense>
  );
}
