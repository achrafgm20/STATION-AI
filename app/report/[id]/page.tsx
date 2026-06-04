'use client';

import { useEffect, useState, use } from 'react';
import PrintableReport from '../../business-plan/components/PrintableReport';
import { WizardData } from '../../business-plan/types';

export default function ReportViewer({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<WizardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        if (!id) return;
        
        // 1. Try decoding as base64 client-side first for stateless Vercel URLs (supports French UTF-8 accents)
        try {
          const base64 = id.replace(/-/g, '+').replace(/_/g, '/');
          const binString = atob(base64);
          const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0) || 0);
          const str = new TextDecoder().decode(bytes);
          const parsed = JSON.parse(str);
          if (parsed && typeof parsed === 'object' && parsed.idea) {
            setData(parsed);
            setLoading(false);
            return;
          }
        } catch (e) {
          // Not a valid base64 JSON, fall back to API fetching
        }
        
        // 2. Fall back to API route
        const res = await fetch(`/api/report?id=${id}`);
        if (!res.ok) {
          throw new Error('Report introuvable ou expiré.');
        }
        
        const json = await res.json();
        if (json.data) {
          setData(json.data);
        } else {
          throw new Error('Données invalides.');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-gray-800">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="font-medium animate-pulse">Chargement du rapport...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center space-y-4">
          <div className="text-4xl">⚠️</div>
          <h1 className="text-xl font-bold text-gray-900">Oups !</h1>
          <p className="text-gray-600">{error || 'Le rapport n\'a pas pu être chargé.'}</p>
          <p className="text-sm text-gray-400">Le lien a peut-être expiré. Les rapports mobiles ne sont conservés qu'une heure.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top action bar for mobile viewing */}
      <div className="bg-white border-b border-gray-200 text-gray-900 p-3 md:p-4 sticky top-0 z-50 shadow-sm flex justify-between items-center print:hidden">
        <div className="font-bold text-sm md:text-base flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
            <span className="text-orange-600 text-lg">📄</span>
          </div>
          <div className="flex flex-col">
            <span className="leading-none text-gray-900">Rapport d'Incubation</span>
            <span className="text-[10px] text-gray-500 font-normal">Station Entrepreneur</span>
          </div>
        </div>
        <button 
          onClick={() => window.print()}
          className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl text-xs font-semibold transition shadow-md shadow-orange-500/20 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          Sauvegarder PDF
        </button>
      </div>

      <div className="flex-1 w-full max-w-5xl mx-auto md:py-8 md:px-4">
        <div className="bg-white md:rounded-3xl md:shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border-t md:border border-gray-100">
          <PrintableReport data={data} previewMode={true} />
        </div>
      </div>
    </div>
  );
}
