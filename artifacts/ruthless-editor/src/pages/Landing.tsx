import { PublicLayout } from "@/components/layout/PublicLayout";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";
import { Brain, Search, Activity, BookOpen, Target, Users, Check, X } from "lucide-react";

export default function Landing() {
  const { login, isAuthenticated } = useAuth();
  
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="scanlines" />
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
              <span className="w-2 h-2 rounded-full bg-primary crimson-pulse" />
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
              <a href="#how-it-works" className="px-8 py-4 rounded-sm bg-white/5 border border-white/10 text-white font-bold tracking-widest uppercase text-sm transition-all hover:bg-white/10 w-full sm:w-auto">
                View Methodology
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 bg-background relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Three steps to shatter the illusions you have about your draft. No platitudes, just pathology.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Upload the Body",
                desc: "Submit your manuscript in full. We accept thrillers, mysteries, and suspense that are ready to be torn apart."
              },
              {
                title: "Select Intensity",
                desc: "Choose from a light structural scan to a full 'Brutal Mode' autopsy. Tell us how much truth you can handle."
              },
              {
                title: "Receive the Verdict",
                desc: "Within minutes, you'll receive a hyper-detailed forensic report exposing every weak point and structural fracture."
              }
            ].map((step, i) => (
              <div key={i} className="glass-panel p-10 group hover:border-primary/50 transition-colors duration-500 relative">
                <div className="absolute -top-6 -left-6 w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-display font-bold text-2xl shadow-[0_0_20px_rgba(220,38,38,0.5)] border-4 border-background">
                  {i+1}
                </div>
                <h3 className="text-xl font-bold mt-4 mb-4 font-display tracking-wide">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Diagnose */}
      <section className="py-32 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 md:flex md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">What We Diagnose</h2>
              <p className="text-muted-foreground text-lg">
                Our AI model is trained on the brutal realities of commercial publishing. It detects the invisible flaws that agents reject on page ten.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: "Psychological Depth", desc: "We pinpoint characters acting out of plot necessity rather than human inevitability. No more hollow motivations." },
              { icon: Search, title: "Structural Integrity", desc: "We find the sagging middles, the false stakes, and the turning points that fail to turn." },
              { icon: Activity, title: "Pacing Pathology", desc: "A heat map of your narrative tension. We show exactly where the reader will put the book down." },
              { icon: BookOpen, title: "Prose Quality", desc: "Cliché detection, filter word elimination, and highlighting 'telling' when you should be 'showing'." },
              { icon: Target, title: "Market Viability", desc: "Is the concept strong enough for the current thriller market? Or is it a regurgitation of a trope from 2012?" },
              { icon: Users, title: "Character Magnetism", desc: "We score your protagonist's agency and your antagonist's threat level. Boring villains will be called out." }
            ].map((diag, i) => (
              <div key={i} className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors rounded-sm">
                <diag.icon className="w-8 h-8 text-primary mb-6" />
                <h3 className="text-lg font-bold mb-3 font-display">{diag.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{diag.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-background relative z-10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-20 text-center">The Verdict Speaks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "It told me my protagonist was 'under-imagined.' It was right. I spent a week rewriting her, and finally got my first full request from an agent.",
                author: "Sarah J.",
                role: "Domestic Suspense Writer"
              },
              {
                quote: "The Pacing Pathology feature is devastating. It highlighted a 40-page stretch in Act II and essentially said: 'Nothing happens here.' Brutal, but necessary.",
                author: "Marcus T.",
                role: "Crime Thriller Author"
              },
              {
                quote: "I thought my twist was clever. Ruthless Editor called it 'unearned and structurally unhinged.' It saved me from self-publishing a fundamentally broken book.",
                author: "Elena R.",
                role: "Psychological Thriller Writer"
              }
            ].map((test, i) => (
              <div key={i} className="glass-panel p-8 relative">
                <div className="text-6xl text-white/10 font-display absolute top-4 left-6">"</div>
                <p className="text-white/80 leading-relaxed mb-8 relative z-10 italic">
                  {test.quote}
                </p>
                <div className="border-t border-white/10 pt-4 mt-auto">
                  <p className="font-bold font-display">{test.author}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-32 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Choose Your Pain</h2>
            <p className="text-muted-foreground text-lg">Pick the level of scrutiny your manuscript requires.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="p-8 border border-white/10 bg-white/[0.02] rounded-sm flex flex-col">
              <h3 className="text-xl font-display font-bold text-white mb-2">First Blood</h3>
              <div className="text-3xl font-bold mb-6">$0<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-sm text-muted-foreground">
                <li className="flex gap-3"><Check className="w-4 h-4 text-white/50" /> 1 Analysis per month</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-white/50" /> First 10,000 words only</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-white/50" /> Basic structural overview</li>
                <li className="flex gap-3 text-white/20"><X className="w-4 h-4" /> Brutal Mode</li>
              </ul>
              <button className="w-full py-3 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors rounded-sm">
                Start Free
              </button>
            </div>

            {/* Pro */}
            <div className="p-8 border border-white/20 bg-white/[0.05] rounded-sm flex flex-col">
              <h3 className="text-xl font-display font-bold text-white mb-2">Interrogation</h3>
              <div className="text-3xl font-bold mb-6">$19<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-sm text-muted-foreground">
                <li className="flex gap-3"><Check className="w-4 h-4 text-white/80" /> 5 Analyses per month</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-white/80" /> Full chapter + Synopsis</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-white/80" /> Pacing heatmap</li>
                <li className="flex gap-3 text-white/20"><X className="w-4 h-4" /> Brutal Mode</li>
              </ul>
              <button className="w-full py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-white/90 transition-colors rounded-sm">
                Subscribe Pro
              </button>
            </div>

            {/* Premium */}
            <div className="p-8 border-2 border-primary bg-primary/5 rounded-sm flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Most Painful</div>
              <h3 className="text-xl font-display font-bold text-primary mb-2">Autopsy</h3>
              <div className="text-3xl font-bold text-white mb-6">$49<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-sm text-white/80">
                <li className="flex gap-3"><Check className="w-4 h-4 text-primary" /> Unlimited Analyses</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-primary" /> Full Manuscript Support</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-primary" /> Brutal Mode Unlocked</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-primary" /> Draft Comparison</li>
                <li className="flex gap-3"><Check className="w-4 h-4 text-primary" /> PDF Export</li>
              </ul>
              <button className="w-full py-3 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors rounded-sm shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                Get Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] mix-blend-overlay opacity-20 object-cover" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-8 leading-tight">
            Your manuscript has a diagnosis. <br />Are you ready to hear it?
          </h2>
          {isAuthenticated ? (
            <Link href="/dashboard" className="inline-block px-10 py-5 bg-black text-white font-bold tracking-widest uppercase text-sm hover:bg-black/80 transition-colors rounded-sm border border-white/10">
              Go To Dashboard
            </Link>
          ) : (
            <button onClick={() => login()} className="px-10 py-5 bg-black text-white font-bold tracking-widest uppercase text-sm hover:bg-black/80 transition-colors rounded-sm border border-white/10">
              Submit Your Draft Now
            </button>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
