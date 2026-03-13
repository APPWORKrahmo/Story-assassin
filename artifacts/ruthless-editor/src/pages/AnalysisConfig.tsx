import { AppLayout } from "@/components/layout/AppLayout";
import { Link, useParams, useLocation } from "wouter";
import { useState } from "react";
import { AnalysisMode, AnalysisIntensity, useCreateAnalysis, useGetManuscript } from "@workspace/api-client-react";
import { Loader2, Zap, Sword, Skull } from "lucide-react";
import { MOCK_MANUSCRIPTS } from "@/components/ui/MockData";
import { useToast } from "@/hooks/use-toast";

export default function AnalysisConfig() {
  const { id: msId } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const { data: manuscript } = useGetManuscript(msId || "", { query: { enabled: !!msId && !msId.startsWith('m-') } });
  const displayMs = manuscript || MOCK_MANUSCRIPTS.find(m => m.id === msId) || MOCK_MANUSCRIPTS[0];

  const [selectedMode, setSelectedMode] = useState<AnalysisMode>(AnalysisMode.full_forensic);
  const [selectedIntensity, setSelectedIntensity] = useState<AnalysisIntensity>(AnalysisIntensity.ruthless);
  
  const createAnalysis = useCreateAnalysis();

  const handleStart = () => {
    if (!msId) return;
    createAnalysis.mutate({
      id: msId,
      data: { mode: selectedMode, intensity: selectedIntensity }
    }, {
      onSuccess: () => {
        toast({ title: "Analysis initiated.", description: "The engine is dissecting your work." });
        // Simulating processing time then redirecting to a result
        setTimeout(() => setLocation(`/analyses/a-1`), 1500);
      },
      onError: () => {
        toast({ title: "Demo Mode", description: "Navigating to mock results." });
        setTimeout(() => setLocation(`/analyses/a-1`), 800);
      }
    });
  };

  const modes = [
    { id: AnalysisMode.full_forensic, label: "Full Forensic", desc: "Comprehensive structural, psychological, and prose breakdown." },
    { id: AnalysisMode.pacing_audit, label: "Pacing Pathology", desc: "Maps tension spikes and flatlines strictly." },
    { id: AnalysisMode.character_psychology, label: "Psychological Audit", desc: "Deep dive into character contradictions, desire, and damage." },
    { id: AnalysisMode.marketability_report, label: "Market Reality", desc: "Commercial viability analysis against current genre expectations." }
  ];

  const intensities = [
    { id: AnalysisIntensity.sharp, label: "Sharp", desc: "Direct and analytical. Standard editorial feedback.", icon: Zap, color: "text-blue-400" },
    { id: AnalysisIntensity.ruthless, label: "Ruthless", desc: "Unsparing diagnosis of flaws. The recommended setting.", icon: Sword, color: "text-primary" },
    { id: AnalysisIntensity.annihilate, label: "Annihilate", desc: "Devastatingly honest. Only for those ready to kill their darlings.", icon: Skull, color: "text-destructive" }
  ];

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-4">Configure Analysis</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Set the parameters for the autopsy of <strong className="text-white">"{displayMs?.title}"</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Mode Selection */}
          <div className="glass-panel p-8">
            <h2 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-6">Target Vectors</h2>
            <div className="space-y-4">
              {modes.map(mode => (
                <div 
                  key={mode.id}
                  onClick={() => setSelectedMode(mode.id)}
                  className={`p-5 rounded-sm border cursor-pointer transition-all ${selectedMode === mode.id ? 'border-primary bg-primary/10' : 'border-white/10 bg-background hover:bg-white/5'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`font-bold tracking-wide ${selectedMode === mode.id ? 'text-primary' : 'text-white'}`}>{mode.label}</h3>
                    {selectedMode === mode.id && <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(220,38,38,0.8)]" />}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mode.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Intensity Selection */}
          <div className="glass-panel p-8">
            <h2 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-6">Critique Intensity</h2>
            <div className="space-y-4">
              {intensities.map(int => {
                const Icon = int.icon;
                const isSelected = selectedIntensity === int.id;
                return (
                  <div 
                    key={int.id}
                    onClick={() => setSelectedIntensity(int.id)}
                    className={`p-5 rounded-sm border cursor-pointer transition-all ${isSelected ? `border-white/30 bg-white/5` : 'border-white/5 bg-background hover:bg-white/5'}`}
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className={`w-8 h-8 rounded-sm flex items-center justify-center bg-background border ${isSelected ? 'border-white/30' : 'border-white/10'}`}>
                        <Icon className={`w-4 h-4 ${isSelected ? int.color : 'text-muted-foreground'}`} />
                      </div>
                      <h3 className={`font-bold tracking-wide text-lg ${isSelected ? 'text-white' : 'text-muted-foreground'}`}>{int.label}</h3>
                    </div>
                    <p className={`text-sm ml-12 ${isSelected ? 'text-white/80' : 'text-muted-foreground/60'}`}>{int.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <button 
                onClick={handleStart}
                disabled={createAnalysis.isPending}
                className="w-full py-5 bg-primary text-white font-bold tracking-widest uppercase rounded-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_40px_rgba(220,38,38,0.6)] disabled:opacity-50 disabled:shadow-none flex justify-center items-center gap-3 text-lg"
              >
                {createAnalysis.isPending ? (
                  <><Loader2 className="w-6 h-6 animate-spin" /> Processing...</>
                ) : (
                  <><Sword className="w-6 h-6"/> Execute Analysis</>
                )}
              </button>
              <p className="text-center text-xs text-muted-foreground mt-4 font-mono">ESTIMATED TIME: ~45 SECONDS</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
