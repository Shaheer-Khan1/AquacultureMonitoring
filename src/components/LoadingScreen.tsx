import { RefreshCw } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
      <RefreshCw className="animate-spin text-emerald-400 mb-4" size={40} />
      <p className="text-lg font-medium tracking-wide">Syncing satellite metrics for your dam...</p>
    </div>
  );
}
