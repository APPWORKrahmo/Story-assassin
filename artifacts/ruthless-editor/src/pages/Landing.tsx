import { PublicLayout } from "@/components/layout/PublicLayout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";

export default function Landing() {
  const { login, isAuthenticated } = useAuth();
  
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* landing page hero scenic dark red mist ink in water */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Dark abstract background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold tracking-widest text-white/80 uppercase">The Elite Analysis Engine</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[1.1] tracking-tight mb-8">
              Your manuscript <br className="hidden md:block" />
              <span className="text-gradient">needs the truth.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12 font-light">
              Not a gentle writing coach. A story predator. 
              We diagnose pacing slips, structural rot, and false stakes with extreme precision. 
              Find out if your thriller is bold, broken, or publishable.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {isAuthenticated ? (
                <Link href="/dashboard" className="px-8 py-4 rounded-sm bg-primary text-white font-bold tracking-widest uppercase text-sm transition-all hover:bg-primary/90 shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:shadow-[0_0_50px_rgba(220,38,38,0.6)] w-full sm:w-auto">
                  Enter Dashboard
                </Link>
              ) : (
                <button onClick={() => login()} className="px-8 py-4 rounded-sm bg-primary text-white font-bold tracking-widest uppercase text-sm transition-all hover:bg-primary/90 shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:shadow-[0_0_50px_rgba(220,38,38,0.6)] w-full sm:w-auto">
                  Submit to Analysis
                </button>
              )}
              <a href="#features" className="px-8 py-4 rounded-sm bg-white/5 border border-white/10 text-white font-bold tracking-widest uppercase text-sm transition-all hover:bg-white/10 w-full sm:w-auto">
                View Methodology
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-background relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Autopsy Your Story</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Our AI is trained on elite publishing standards for commercial fiction. It does not care about your feelings. It cares about the market.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Psychological Audit",
                desc: "We detect character behavior that feels authored rather than psychologically inevitable. No more shallow motivations."
              },
              {
                title: "Pacing Pathology",
                desc: "Identify exactly where tension flatlines. We pinpoint scenes that merely withhold information instead of generating dread."
              },
              {
                title: "Market Reality Check",
                desc: "Is it too familiar? Is it fresh but sellable? Or is it rule-breaking in a way that sabotages the manuscript entirely?"
              }
            ].map((f, i) => (
              <div key={i} className="glass-panel p-10 group hover:border-primary/50 transition-colors duration-500">
                <div className="w-12 h-12 bg-white/5 rounded-sm flex items-center justify-center mb-8 border border-white/10 text-primary font-display font-bold text-xl group-hover:bg-primary/20 transition-colors">
                  0{i+1}
                </div>
                <h3 className="text-xl font-bold mb-4 font-display tracking-wide">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
