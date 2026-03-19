import { useEffect } from 'react';
import { Dashboard } from '@/components/layout/Dashboard';
import { useHAStore } from '@/lib/ha-store';
import { connectHA } from '@/lib/ha-client';

function App() {
  const connected = useHAStore((s) => s.connected);

  useEffect(() => {
    connectHA().catch((err) => {
      console.error('Failed to connect to Home Assistant:', err);
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Connection indicator */}
      <div className="fixed right-3 top-3 z-50 flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-xs">
        <span
          className={`inline-block h-2 w-2 rounded-full ${
            connected ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
        {connected ? 'Connected' : 'Disconnected'}
      </div>
      <Dashboard />
    </div>
  );
}

export default App;
