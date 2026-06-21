import { useEffect } from 'react';
import { useAuth } from './hooks/useAuth.js';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  const { notification, clearNotification } = useAuth();

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        clearNotification();
      }, 3100);
      return () => clearTimeout(timer);
    }
  }, [notification, clearNotification]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(99,102,241,0.18),_transparent_28%),#020617] text-slate-100">
      <AppRoutes />
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 max-w-xs rounded-2xl border border-slate-500/50 bg-slate-900/95 p-4 shadow-glass backdrop-blur-xl">
          <p className="text-sm text-slate-300">{notification}</p>
        </div>
      )}
    </div>
  );
}

export default App;
