'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

type Step10MiseEnLigneProps = {
  terminalLines: string[];
  terminalComplete: boolean;
  deployedUrl?: string;
  reportUrl?: string;
};

export default function Step10MiseEnLigne({
  terminalLines,
  terminalComplete,
  deployedUrl,
  reportUrl,
}: Step10MiseEnLigneProps) {
  const [deployedQr, setDeployedQr] = useState('');
  const [reportQr, setReportQr] = useState('');

  useEffect(() => {
    if (deployedUrl) {
      QRCode.toDataURL(deployedUrl, { margin: 1, width: 256, errorCorrectionLevel: 'L' })
        .then(setDeployedQr)
        .catch((err) => console.error('Failed to generate deployed URL QR Code:', err));
    }
  }, [deployedUrl]);

  useEffect(() => {
    if (reportUrl) {
      QRCode.toDataURL(reportUrl, { margin: 1, width: 256, errorCorrectionLevel: 'L' })
        .then(setReportQr)
        .catch((err) => console.error('Failed to generate report URL QR Code:', err));
    }
  }, [reportUrl]);

  return (
    <div className="w-full max-w-3xl mx-auto text-center space-y-8">
      <h2 className="text-3xl font-medium text-text-primary font-sans">La Mise en Ligne</h2>
      <p className="text-sm text-text-secondary">
        Votre site vitrine est maintenant en ligne sur nos serveurs CDN.
      </p>

      {/* Terminal simulation */}
      <div className="bg-black/90 border border-white/10 rounded-2xl p-5 text-left font-mono text-xs sm:text-sm text-green-400 min-h-[180px] max-w-lg mx-auto shadow-2xl">
        <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2 text-white/40">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs font-semibold uppercase tracking-wider">
            Terminal - Deploy Pipeline
          </span>
        </div>
        <div className="space-y-2">
          {terminalLines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
          {!terminalComplete && (
            <div className="flex items-center gap-1.5 text-white/50">
              <span>$ deploying</span>
              <span className="w-1.5 h-3 bg-white/50 animate-pulse" />
            </div>
          )}
        </div>
      </div>

      {/* Post-deployment deliverable display */}
      {terminalComplete && (
        <div className="flex flex-col items-center justify-center gap-8 pt-4">
          {/* Deliverables details - placed at the top */}
          <div className="text-center max-w-xl space-y-4">
            <h3 className="text-2xl font-bold text-white flex items-center justify-center gap-2 font-sans">
              <span>🚀</span> Votre projet est lancé !
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed max-w-lg mx-auto">
              Scannez le QR Code pour ouvrir votre site vitrine fonctionnel sur votre téléphone, ou
              téléchargez votre business plan et étude de marché locale en PDF.
            </p>
          </div>

          {/* QR Codes container - side by side */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center w-full">
            {deployedUrl && (
              <div className="bg-white/5 p-5 rounded-3xl border border-white/10 shadow-xl flex flex-col items-center w-64 mx-auto sm:mx-0">
                <span className="text-xs font-bold text-white/60 mb-2 uppercase tracking-wide">🔗 Site Web</span>
                <div className="bg-white p-2 rounded-2xl mb-2">
                  {deployedQr ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={deployedQr} alt="QR Code Site" className="w-36 h-36" />
                  ) : (
                    <div className="w-36 h-36 bg-gray-200 animate-pulse rounded-xl" />
                  )}
                </div>
                <span className="text-[9px] text-white/40 mt-2 font-mono tracking-tight max-w-[220px] truncate text-center">
                  {deployedUrl}
                </span>
                <a
                  href={deployedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full bg-white text-black hover:bg-white/90 py-2.5 rounded-md text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 text-center font-sans"
                >
                  🔗 Visiter
                </a>
              </div>
            )}
            {reportUrl && (
              <div className="bg-white/5 p-5 rounded-3xl border border-white/10 shadow-xl flex flex-col items-center w-64 mx-auto sm:mx-0">
                <span className="text-xs font-bold text-white/60 mb-2 uppercase tracking-wide">📄 PDF Mobile</span>
                <div className="bg-white p-2 rounded-2xl mb-2">
                  {reportQr ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={reportQr} alt="QR Code PDF" className="w-36 h-36" />
                  ) : (
                    <div className="w-36 h-36 bg-gray-200 animate-pulse rounded-xl" />
                  )}
                </div>
                <span className="text-[9px] text-white/40 mt-2 font-mono tracking-tight max-w-[220px] truncate text-center">
                  {reportUrl}
                </span>
                <button
                  type="button"
                  onClick={() => window.open(reportUrl, '_blank')}
                  className="mt-3 w-full bg-primary-orange text-white hover:bg-primary-orange/90 py-2.5 rounded-md text-xs font-semibold transition-all duration-300 flex items-center justify-center gap-1.5 text-center font-sans shadow-[0_4px_12px_rgba(255,121,0,0.2)]"
                >
                  📱 Ouvrir sur Mobile
                </button>
              </div>
            )}
          </div>

          {/* Action button centered below the QR codes */}
          <div className="pt-2 w-full max-w-xs mx-auto">
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full bg-white text-black hover:bg-white/90 py-3.5 px-6 rounded-md text-sm font-semibold shadow-md transition cursor-pointer flex items-center justify-center gap-2"
            >
              📄 Rapport PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
