import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Home, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/hooks/useAuth';

export default function NotFound() {
  const navigate = useNavigate();
  const { resolvedTheme, accentColor } = useTheme();
  const { isAuthenticated } = useAuth();
  
  const handleHomeClick = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--nezuko-bg)] bg-grid-pattern bg-[length:40px_40px] flex flex-col transition-colors duration-300">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white bg-primary"
          >
            <Shield className="w-4 h-4" />
          </div>
          <span className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Nezuko Admin</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/20"
             style={{ background: resolvedTheme === 'dark' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)' }}>
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-xs font-mono text-red-500">SYSTEM_OFFLINE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Error Code Badge */}
        <div className="mb-8 px-4 py-2 rounded-lg border border-red-500/20 flex items-center gap-2"
             style={{ background: resolvedTheme === 'dark' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)' }}>
          <span className="text-xs font-mono text-red-500">ERR_VOID_NULL_POINTER :: 0x00404</span>
        </div>

        {/* Large 404 */}
        <div className="relative mb-8">
          <h1 
            className="text-[180px] md:text-[240px] font-black leading-none tracking-tighter text-transparent bg-clip-text select-none"
            style={{ 
              backgroundImage: 'linear-gradient(135deg, var(--primary), hsl(var(--primary) / 0.7))',
              textShadow: resolvedTheme === 'dark' 
                ? `0 0 60px ${accentColor}80, 0 0 120px ${accentColor}4d`
                : `0 0 40px ${accentColor}4d, 0 0 80px ${accentColor}26`,
              WebkitTextStroke: resolvedTheme === 'dark' ? `2px ${accentColor}4d` : `1px ${accentColor}33`
            }}
          >
            404
          </h1>
          {/* Glitch lines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--primary)50, transparent)' }} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none translate-y-4">
            <div className="w-3/4 h-px" style={{ background: 'linear-gradient(90deg, transparent, #22d3ee30, transparent)' }} />
          </div>
        </div>

        {/* Character Image */}
        <div className="relative mb-8 -mt-16">
          <div className="w-48 h-64 relative">
            <img
              src="https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=400&q=80"
              alt="Lost in the void"
              className="w-full h-full object-cover rounded-lg opacity-80"
              style={{ 
                maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)'
              }}
            />
            {/* Overlay effects */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--nezuko-bg)] via-transparent to-transparent" />
            {/* Code snippets */}
            <div className="absolute top-4 left-0 px-2 py-1 rounded text-[10px] font-mono"
                 style={{ background: 'rgba(0,0,0,0.6)', color: 'var(--text-muted)' }}>
              NULL_REF
            </div>
            <div className="absolute top-8 right-0 px-2 py-1 rounded text-[10px] font-mono"
                 style={{ background: 'rgba(0,0,0,0.6)', color: 'var(--text-muted)' }}>
              &lt;void&gt;
            </div>
            <div className="absolute bottom-16 left-2 px-2 py-1 rounded text-[10px] font-mono text-red-500"
                 style={{ background: 'rgba(0,0,0,0.6)' }}>
              error: true
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center" style={{ color: 'var(--text-primary)' }}>
          Lost in the Void
        </h2>
        <p className="text-[var(--text-muted)] text-center max-w-lg mb-8 leading-relaxed">
          The page you are looking for has been consumed by the digital ether. 
          It doesn't exist, has been moved, or you lack the clearance to view it.
        </p>

        {/* Error Code */}
        <div className="px-4 py-2 rounded-lg border border-[var(--nezuko-border)] mb-8"
             style={{ background: 'var(--nezuko-surface)' }}>
          <span className="text-sm font-mono">
            <span className="text-red-500">404</span>
            <span className="text-[var(--text-muted)] mx-2">|</span>
            <span className="text-[var(--text-muted)]">RESOURCE_NOT_FOUND</span>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 bg-primary hover:opacity-90 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105"
            style={{ boxShadow: `0 4px 20px -5px ${accentColor}80` }}
          >
            <LayoutDashboard className="w-4 h-4" />
            Return to Dashboard
          </Button>
          <Button
            onClick={handleHomeClick}
            variant="outline"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border-[var(--nezuko-border)] hover:border-[var(--nezuko-border-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-6 py-3 rounded-xl font-medium transition-all duration-300"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-4 flex items-center justify-center gap-4 text-xs text-[var(--text-muted)] font-mono">
        <span>© 2024 NEZUKO ADMIN SYSTEMS</span>
        <span>•</span>
        <span>v2.4.0-stable :: build_8921x</span>
      </footer>
    </div>
  );
}
