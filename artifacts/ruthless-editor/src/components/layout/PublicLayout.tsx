import { ReactNode } from "react";
import { Link } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";
import { Sword } from "lucide-react";

export function PublicLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated, login } = useAuth();

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative selection:bg-primary/30">
      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)] group-hover:shadow-[0_0_25px_rgba(220,38,38,0.8)] transition-all duration-500">
              <Sword className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-widest text-white">RUTHLESS</h1>
          </Link>
          
          <nav className="flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors tracking-wide">Methodology</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors tracking-wide">Pricing</a>
            
            {isAuthenticated ? (
              <Link href="/dashboard" className="px-6 py-2.5 rounded-sm bg-white/10 hover:bg-white/15 text-white font-medium tracking-wide transition-all border border-white/5">
                Dashboard
              </Link>
            ) : (
              <button 
                onClick={() => login()}
                className="px-6 py-2.5 rounded-sm bg-primary hover:bg-primary/90 text-white font-medium tracking-wide transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]"
              >
                Log In
              </button>
            )}
          </nav>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col pt-20">
        {children}
      </main>
      
      <footer className="border-t border-white/5 py-12 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 opacity-50 grayscale">
            <Sword className="w-5 h-5" />
            <h2 className="text-lg font-display font-bold tracking-widest">RUTHLESS</h2>
          </div>
          <p className="text-xs text-muted-foreground tracking-widest uppercase">
            © {new Date().getFullYear()} Brutal Honesty LLC. Survive the edit.
          </p>
        </div>
      </footer>
    </div>
  );
}
