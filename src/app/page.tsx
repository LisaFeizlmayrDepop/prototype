import { Suspense } from 'react';
import AppContent from '@/components/app-content';

export default function AppPage() {
  // useSearchParams in AppContent requires a Suspense boundary.
  return (
    <Suspense>
      <AppContent />
    </Suspense>
  );
}
