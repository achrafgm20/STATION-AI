import { Suspense } from 'react';
import WizardClient from './WizardClient';

export default function BusinessPlanPage() {
  return (
    <main className="min-h-screen bg-dark-bg text-white flex flex-col p-4 sm:p-8">
      <Suspense fallback={
        <div className="flex-1 flex flex-col items-center justify-center py-12">
          <div className="w-8 h-8 animate-spin rounded-full border-4 border-white/10 border-t-primary-orange mb-4" />
          <p className="text-text-secondary">Chargement de l'assistant...</p>
        </div>
      }>
        <WizardClient />
      </Suspense>
    </main>
  );
}
