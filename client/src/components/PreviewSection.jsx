import { Suspense } from 'react';

export default function PreviewSection({ Component , data}) {
  return (
    <div className="w-2/3 p-4">
      <Suspense fallback={<p>Loading template...</p>}>
        {Component ? (
          <Component  data={data}/>
        ) : (
          <p className="text-red-500">Template not found.</p>
        )}
      </Suspense>
    </div>
  );
}
